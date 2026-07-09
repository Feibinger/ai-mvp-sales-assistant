/**
 * 真实线索巡航引擎 v5
 *
 * 策略：从中国政府采购网(ccgp.gov.cn)抓取公告列表页
 * → 宽泛AI信号捕捉 → 按用户16个精确关键词分类打标
 *
 * 注：AI采购招标是稀缺事件（每日0-1条），结果会在多次巡航中逐步积累。
 */

import * as cheerio from "cheerio";

// ============================================================
// 类型
// ============================================================

interface RawArticle {
  title: string;
  summary: string;
  link: string;
  sourceName: string;
}

interface ClassifiedLead {
  companyName: string;
  eventType: "BIDDING" | "FINANCING" | "AI_RELEASE";
  eventSummary: string;
  sourceChannel: string;
  originalText: string;
  originalLink: string;
}

// ============================================================
// 用户指定的 16 个精确监控关键词（用于分类打标）
// ============================================================

const TRAINING_TARGETS = [
  "AI培训", "人工智能培训", "大模型培训", "AIGC培训",
  "AI赋能", "人工智能训练师",
];

const CONSULTING_TARGETS = [
  "AI咨询", "人工智能咨询", "AI战略咨询", "AI规划咨询",
];

const PROJECT_TARGETS = [
  "AI平台建设", "AI生态建设", "AI赋能季", "AI智能体",
];

// ============================================================
// 宽泛 AI 捕捉词（从公告列表中识别AI相关招标）
// ============================================================

const BROAD_AI_SIGNALS = [
  // 高特异性AI词
  "人工智能", "大模型", "AI大模型", "大语言模型",
  "AIGC", "生成式", "机器学习", "深度学习",
  "AI智能体", "智能体",
  // 财经AI场景
  "智能财务", "财务智能化", "财务AI", "AI财务",
  "智能风控", "风控AI", "智能审单", "智能对账",
  "智能报销", "智能税务", "RPA", "机器人流程自动化",
  "数字员工", "AI中台",
  // AI赋能
  "AI赋能", "智能化转型", "数字化转型",
  "AI培训", "人工智能培训", "AI大模型培训",
  "AI应用", "AI平台", "AI能力",
  // AI基础设施
  "AI算力", "智算中心", "AI服务器",
  "知识图谱", "自然语言处理", "计算机视觉",
  // AI咨询
  "AI咨询", "人工智能咨询", "AI战略咨询", "AI规划咨询",
  // AI项目
  "AI平台建设", "AI生态建设", "AI赋能季",
];

// 非AI含义的"智能"（硬件设备采购）
const NON_AI_SMART_GOODS = [
  "智能空调", "智能门锁", "智能电表", "智能水表",
  "智能马桶", "智能灯", "智能锁", "智能家居",
  "智能黑板", "智能讲台", "智能课桌", "智能床",
  "智能充电", "智能快递柜", "智能垃圾",
];

function hasAISignal(text: string): boolean {
  if (NON_AI_SMART_GOODS.some((g) => text.includes(g))) return false;
  return BROAD_AI_SIGNALS.some((k) => text.includes(k));
}

// ============================================================
// 数据源：ccgp.gov.cn 分类列表页
// ============================================================

const SOURCE_PAGES = [
  {
    name: "中国政府采购网·中央公开招标",
    urls: [
      "https://www.ccgp.gov.cn/cggg/zygg/gkzb/",
      "https://www.ccgp.gov.cn/cggg/zygg/jzxcs/",
      "https://www.ccgp.gov.cn/cggg/zygg/zbgg/",
    ],
  },
  {
    name: "中国政府采购网·地方公开招标",
    urls: [
      "https://www.ccgp.gov.cn/cggg/dfgg/gkzb/",
      "https://www.ccgp.gov.cn/cggg/dfgg/jzxcs/",
      "https://www.ccgp.gov.cn/cggg/dfgg/zbgg/",
    ],
  },
];

// 历史翻页（每次巡航往前翻 3 页历史）
const HISTORY_PAGES = 3;

// ============================================================
// HTTP
// ============================================================

const USER_AGENTS = [
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_5) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Safari/605.1.15",
];

async function fetchWithTimeout(url: string, timeoutMs = 15000): Promise<string | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const ua = USER_AGENTS[Math.floor(Math.random() * USER_AGENTS.length)];
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        "User-Agent": ua,
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8",
        "Cache-Control": "no-cache",
      },
      redirect: "follow",
    });
    if (!res.ok) return null;
    const ct = res.headers.get("content-type") || "";
    if (ct.includes("text/html") || ct.includes("text/xml") || ct.includes("application/xml")) {
      return await res.text();
    }
    return null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

// ============================================================
// HTML 解析
// ============================================================

function parseListingPage(html: string, sourceName: string, baseUrl: string): RawArticle[] {
  const $ = cheerio.load(html);
  const articles: RawArticle[] = [];
  const seen = new Set<string>();

  $("a[href]").each((_, el) => {
    const $el = $(el);
    const title = cleanText($el.text());
    const href = ($el.attr("href") || "").trim();

    if (title.length < 10 || title.length > 200) return;
    if (seen.has(title)) return;

    if (!hasAISignal(title)) return;

    seen.add(title);

    const $parent = $el.closest("li, tr, div, td");
    const context = $parent.length
      ? cleanText($parent.text()).slice(0, 500)
      : title;

    articles.push({
      title,
      summary: context,
      link: normalizeURL(href, baseUrl),
      sourceName,
    });
  });

  return articles.slice(0, 20);
}

// ============================================================
// 分类
// ============================================================

function classify(text: string): "BIDDING" | "AI_RELEASE" {
  if (TRAINING_TARGETS.some((k) => text.includes(k))) return "BIDDING";
  return "AI_RELEASE";
}

// ============================================================
// 公司名提取
// ============================================================

function extractCompanyName(title: string): string {
  let cleaned = title
    .replace(/^(?:关于|消息称|快讯|突发|独家|最新|刚刚|重磅|公告|通知)\s*[:：]?\s*/g, "")
    .replace(/^\[.*?\]\s*/g, "");

  const patterns: RegExp[] = [
    /([一-龥]{2,16}(?:集团|公司|银行|保险|证券|科技|基金|股份|有限|控股|汽车|地产|医药|能源|电信|联通|移动|石油|石化|电网|建筑|航空|钢铁|铁路|港口|电子|信息|软件|数据|金控|资本|创投|咨询|教育|培训|人力|大学|学院|研究院|中心|医院|局|院|所))/,
    /(阿里|腾讯|百度|华为|京东|美团|字节|小米|网易|滴滴|拼多多|携程|蔚来|理想|小鹏|中兴|联想|海康|大华|商汤|旷视|用友|金蝶|浪潮|恒生|宇信|长亮|软通|中软|东软|太极|泛微|致远|蓝凌|明源|汉得|赛意)/,
  ];

  for (const p of patterns) {
    const m = cleaned.match(p);
    if (m) return m[1] || m[0];
  }

  const nameMatch = cleaned.match(/[一-龥A-Za-z]{2,12}/);
  return nameMatch ? nameMatch[0] : "未知企业";
}

// ============================================================
// 工具
// ============================================================

function cleanText(text: string): string {
  return text.replace(/<[^>]+>/g, "").replace(/&[a-z]+;/g, " ").replace(/\s+/g, " ").trim();
}

function normalizeURL(href: string, baseUrl?: string): string {
  if (!href) return "";
  if (href.startsWith("http")) return href;
  if (href.startsWith("//")) return "https:" + href;
  if (baseUrl) {
    try {
      const clean = href.replace(/^\.\//, "");
      return new URL(clean, baseUrl).href;
    } catch {
      if (href.startsWith("/")) return new URL(baseUrl).origin + href;
      return baseUrl.replace(/\/$/, "") + "/" + href.replace(/^\.\//, "");
    }
  }
  return href;
}

function deduplicate(articles: RawArticle[], existing: Set<string>): RawArticle[] {
  return articles.filter((a) => {
    const key = a.title.slice(0, 30);
    if (existing.has(key)) return false;
    existing.add(key);
    return true;
  });
}

// ============================================================
// 主入口
// ============================================================

export interface PatrolResult {
  patrolTime: string;
  totalSources: number;
  sourcesSucceeded: number;
  sourcesFailed: number;
  rawArticlesFound: number;
  newLeads: ClassifiedLead[];
  errors: string[];
}

export async function runPatrol(
  existingTitles: string[] = []
): Promise<PatrolResult> {
  const now = new Date();
  const patrolTime = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")} ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;

  const titleSet = new Set(existingTitles.map((t) => t.slice(0, 30)));
  const allArticles: RawArticle[] = [];
  const errors: string[] = [];
  let sourcesSucceeded = 0;
  let sourcesFailed = 0;

  // 收集所有要抓取的 URL（含历史翻页）
  const allUrls: { url: string; sourceName: string }[] = [];
  for (const src of SOURCE_PAGES) {
    // 当前页
    for (const url of src.urls) {
      allUrls.push({ url, sourceName: src.name });
      // 历史翻页：仅对 gkzb 和 zbgg 类型翻页
      if (url.includes("/gkzb/") || url.includes("/zbgg/")) {
        for (let i = 1; i <= HISTORY_PAGES; i++) {
          const base = url.endsWith("/") ? url : url;
          allUrls.push({
            url: `${base}index_${i}.htm`,
            sourceName: `${src.name}(历史第${i}页)`,
          });
        }
      }
    }
  }

  console.log(`🛰️  启动AI商机巡航 | ${patrolTime}`);
  console.log(`📡 抓取 ${allUrls.length} 个页面 (含${HISTORY_PAGES}页历史)`);
  console.log(`🎯 AI信号 ${BROAD_AI_SIGNALS.length} 个 → 按16个精确关键词分类\n`);

  // 并发抓取（分批控制并发数）
  const BATCH_SIZE = 4;
  for (let i = 0; i < allUrls.length; i += BATCH_SIZE) {
    const batch = allUrls.slice(i, i + BATCH_SIZE);
    const batchResults = await Promise.all(
      batch.map(async ({ url, sourceName }) => {
        try {
          console.log(`  📡 ${sourceName}: ${url}`);
          const html = await fetchWithTimeout(url, 15000);
          if (!html) {
            console.log(`  ⚠️  无法访问`);
            return { sourceName, articles: [] as RawArticle[], failed: true };
          }
          const articles = parseListingPage(html, sourceName, url);
          if (articles.length > 0) {
            console.log(`  ✅ 找到 ${articles.length} 条AI公告`);
            articles.slice(0, 2).forEach((a) =>
              console.log(`     - ${a.title.slice(0, 60)}`)
            );
          }
          return { sourceName, articles, failed: false };
        } catch (err: any) {
          errors.push(`${sourceName}: ${err.message}`);
          console.log(`  ❌ ${err.message}`);
          return { sourceName, articles: [] as RawArticle[], failed: true };
        }
      })
    );

    for (const r of batchResults) {
      if (!r.failed && r.articles.length > 0) {
        sourcesSucceeded++;
      } else if (r.failed) {
        sourcesFailed++;
      }
      allArticles.push(...r.articles);
    }
  }

  // 去重
  const unique = deduplicate(allArticles, titleSet);
  console.log(`\n📊 原始 ${allArticles.length} 篇 → 去重后 ${unique.length} 篇`);

  // 生成线索
  const newLeads: ClassifiedLead[] = unique.map((a) => ({
    companyName: extractCompanyName(a.title),
    eventType: classify(a.title + " " + a.summary),
    eventSummary: a.summary.length > 200 ? a.summary.slice(0, 197) + "..." : a.summary,
    sourceChannel: a.sourceName,
    originalText: a.summary || a.title,
    originalLink: a.link || "",
  }));

  const trainingCount = newLeads.filter((l) => l.eventType === "BIDDING").length;
  const otherCount = newLeads.filter((l) => l.eventType === "AI_RELEASE").length;

  console.log(`🎯 入库: AI培训 ${trainingCount} 条 | AI咨询/项目 ${otherCount} 条`);
  console.log(`📡 成功 ${sourcesSucceeded} 页, 失败 ${sourcesFailed} 页\n`);

  return {
    patrolTime,
    totalSources: allUrls.length,
    sourcesSucceeded,
    sourcesFailed,
    rawArticlesFound: allArticles.length,
    newLeads,
    errors,
  };
}
