// ---------- 用户 ----------
export interface MockUser {
  id: string;
  name: string;
  email: string;
  avatar: string | null;
  role: string;
}

// ---------- 线索 ----------
export type EventType = "BIDDING" | "FINANCING" | "AI_RELEASE";

export const EventTypeLabels: Record<EventType, string> = {
  BIDDING: "AI培训",
  FINANCING: "战略融资",
  AI_RELEASE: "AI咨询/项目",
};

export const EventTypeColors: Record<EventType, string> = {
  BIDDING: "bg-blue-100 text-blue-700 border-blue-200",
  FINANCING: "bg-green-100 text-green-700 border-green-200",
  AI_RELEASE: "bg-purple-100 text-purple-700 border-purple-200",
};

export interface Lead {
  id: string;
  companyName: string;
  companyLogo: string | null;
  eventType: EventType;
  eventSummary: string;
  sourceChannel: string;
  originalText: string | null;
  originalLink: string | null;
  capturedAt: string;
  lastPatrolAt: string | null;
}

// ---------- 商机判定 ----------
export type ScoreOption = "A" | "B" | "C";

export const ScoreOptionLabels: Record<ScoreOption, string> = {
  A: "",
  B: "",
  C: "",
};

export interface Dimension {
  key: string;
  name: string;
  weight: number;
  weightLabel: string;
  options: {
    value: ScoreOption;
    label: string;
    score: number;
  }[];
}

export interface ScoreResult {
  totalScore: number;
  level: "S" | "A" | "B" | "C";
  levelLabel: string;
  color: string;
  salesAction: string;
  talkScript: string;
  dimensions: {
    revenue: { option: ScoreOption; score: number };
    contact: { option: ScoreOption; score: number };
    history: { option: ScoreOption; score: number };
    ai: { option: ScoreOption; score: number };
    visit: { option: ScoreOption; score: number };
  };
}

export interface ScoringRecord {
  id: string;
  leadId: string | null;
  companyName: string | null;
  totalScore: number;
  level: string;
  salesAction: string;
  createdAt: string;
}

// ---------- 对话 ----------
export interface ChatSession {
  id: string;
  type: "PRACTICE" | "KNOWLEDGE";
  title: string | null;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  sessionId: string;
  role: "user" | "assistant" | "system";
  content: string;
  suggestion: string | null;
  createdAt: string;
}

// ---------- 模拟演练配置 ----------
export type ClientStyle = "aggressive" | "conservative" | "hesitant";

export const ClientStyleLabels: Record<ClientStyle, string> = {
  aggressive: "激进挑剔型",
  conservative: "保守稳健型",
  hesitant: "亲和犹豫型",
};

export interface PracticeConfig {
  clientContext: string;
  clientStyle: ClientStyle;
  visitGoal: string;
}
