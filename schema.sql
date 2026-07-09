-- ============================================================
-- AI MVP 销售助手 · 数据库建表 SQL
-- 适用于 Turso (libsql) 和任何 SQLite 兼容数据库
-- ============================================================

CREATE TABLE IF NOT EXISTS User (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  avatar TEXT,
  role TEXT NOT NULL DEFAULT 'sales',
  createdAt TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS Lead (
  id TEXT PRIMARY KEY,
  companyName TEXT NOT NULL,
  companyLogo TEXT,
  eventType TEXT NOT NULL,
  eventSummary TEXT NOT NULL,
  sourceChannel TEXT NOT NULL,
  originalText TEXT,
  originalLink TEXT,
  capturedAt TEXT NOT NULL DEFAULT (datetime('now')),
  lastPatrolAt TEXT,
  createdAt TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS ScoringRecord (
  id TEXT PRIMARY KEY,
  leadId TEXT,
  companyName TEXT,
  revenueOption TEXT NOT NULL,
  revenueScore INTEGER NOT NULL,
  contactOption TEXT NOT NULL,
  contactScore INTEGER NOT NULL,
  historyOption TEXT NOT NULL,
  historyScore INTEGER NOT NULL,
  aiOption TEXT NOT NULL,
  aiScore INTEGER NOT NULL,
  visitOption TEXT NOT NULL,
  visitScore INTEGER NOT NULL,
  totalScore REAL NOT NULL,
  level TEXT NOT NULL,
  salesAction TEXT NOT NULL,
  createdAt TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (leadId) REFERENCES Lead(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS ChatSession (
  id TEXT PRIMARY KEY,
  type TEXT NOT NULL,
  title TEXT,
  userId TEXT,
  createdAt TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS ChatMessage (
  id TEXT PRIMARY KEY,
  sessionId TEXT NOT NULL,
  role TEXT NOT NULL,
  content TEXT NOT NULL,
  suggestion TEXT,
  createdAt TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (sessionId) REFERENCES ChatSession(id) ON DELETE CASCADE
);
