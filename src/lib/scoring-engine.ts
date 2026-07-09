import type { ScoreOption, ScoreResult } from "@/types";

export const DIMENSIONS = [
  {
    key: "revenue",
    name: "① 企业年营收",
    weight: 0.2,
    weightLabel: "20%",
    options: [
      { value: "A" as ScoreOption, label: "A. ≥100亿 或 员工≥5000人", score: 10 },
      { value: "B" as ScoreOption, label: "B. 10-100亿 或 员工1000-5000人", score: 6 },
      { value: "C" as ScoreOption, label: "C. <10亿 且 员工<1000人", score: 2 },
    ],
  },
  {
    key: "contact",
    name: "② 对接人最高职级",
    weight: 0.25,
    weightLabel: "25%",
    options: [
      { value: "A" as ScoreOption, label: "A. CFO/财务总监/财务共享中心负责人", score: 10 },
      { value: "B" as ScoreOption, label: "B. HRD/业务VP/企管部负责人", score: 6 },
      { value: "C" as ScoreOption, label: "C. 培训经理/专员/行政", score: 2 },
    ],
  },
  {
    key: "history",
    name: "③ 与我们的历史年合作档位",
    weight: 0.2,
    weightLabel: "20%",
    options: [
      { value: "A" as ScoreOption, label: "A. 过去采购过9.8w及以上项目", score: 10 },
      { value: "B" as ScoreOption, label: "B. 过去采购过1-9.8w", score: 6 },
      { value: "C" as ScoreOption, label: "C. 从未合作过", score: 2 },
    ],
  },
  {
    key: "ai",
    name: "④ 客户对AI最关心的场景",
    weight: 0.2,
    weightLabel: "20%",
    options: [
      { value: "A" as ScoreOption, label: "A. 财务智能化/风控/RPA/降本增效（明确）", score: 10 },
      { value: "B" as ScoreOption, label: "B. 数字化转型/业务赋能", score: 6 },
      { value: "C" as ScoreOption, label: "C. 没提过AI / 不感兴趣", score: 2 },
    ],
  },
  {
    key: "visit",
    name: "⑤ 基于AI主题已拜访次数",
    weight: 0.15,
    weightLabel: "15%",
    options: [
      { value: "A" as ScoreOption, label: "A. 2次及以上", score: 10 },
      { value: "B" as ScoreOption, label: "B. 1次", score: 6 },
      { value: "C" as ScoreOption, label: "C. 从未拜访", score: 2 },
    ],
  },
];

const LEVEL_CONFIG = {
  S: {
    label: "S级 · 今日必跟",
    color: "text-green-600 bg-green-50 border-green-200",
    dotColor: "🟢",
    salesAction: "今日必跟",
    talkScript:
      '我们刚给【同行业对标】做过财务AI赋能，发您一份案例参考？',
  },
  A: {
    label: "A级 · 本周重点",
    color: "text-yellow-600 bg-yellow-50 border-yellow-200",
    dotColor: "🟡",
    salesAction: "本周重点",
    talkScript:
      "我们有个免费企业AI实践案例分享，您是否有时间来参加？",
  },
  B: {
    label: "B级 · 本月跟进",
    color: "text-orange-600 bg-orange-50 border-orange-200",
    dotColor: "🟠",
    salesAction: "本月跟进",
    talkScript:
      "发白皮书/行业报告，建立认知，不急于推产品",
  },
  C: {
    label: "C级 · 培育池",
    color: "text-red-600 bg-red-50 border-red-200",
    dotColor: "🔴",
    salesAction: "培育池",
    talkScript:
      "自动化邮件触达，不消耗主力销售精力",
  },
} as const;

export function getLevel(totalScore: number): "S" | "A" | "B" | "C" {
  if (totalScore >= 80) return "S";
  if (totalScore >= 60) return "A";
  if (totalScore >= 40) return "B";
  return "C";
}

export function calculateScore(dimensions: {
  revenue: ScoreOption;
  contact: ScoreOption;
  history: ScoreOption;
  ai: ScoreOption;
  visit: ScoreOption;
}): ScoreResult {
  const revenueScore =
    DIMENSIONS[0].options.find((o) => o.value === dimensions.revenue)?.score ?? 2;
  const contactScore =
    DIMENSIONS[1].options.find((o) => o.value === dimensions.contact)?.score ?? 2;
  const historyScore =
    DIMENSIONS[2].options.find((o) => o.value === dimensions.history)?.score ?? 2;
  const aiScore =
    DIMENSIONS[3].options.find((o) => o.value === dimensions.ai)?.score ?? 2;
  const visitScore =
    DIMENSIONS[4].options.find((o) => o.value === dimensions.visit)?.score ?? 2;

  const totalScore =
    revenueScore * 0.2 +
    contactScore * 0.25 +
    historyScore * 0.2 +
    aiScore * 0.2 +
    visitScore * 0.15;

  const level = getLevel(totalScore);
  const config = LEVEL_CONFIG[level];

  return {
    totalScore: Math.round(totalScore * 10) / 10,
    level,
    levelLabel: config.label,
    color: config.color,
    salesAction: config.salesAction,
    talkScript: config.talkScript,
    dimensions: {
      revenue: { option: dimensions.revenue, score: revenueScore },
      contact: { option: dimensions.contact, score: contactScore },
      history: { option: dimensions.history, score: historyScore },
      ai: { option: dimensions.ai, score: aiScore },
      visit: { option: dimensions.visit, score: visitScore },
    },
  };
}
