"use client";

import React, { useState, useCallback, useRef, useEffect } from "react";
import { QuickChips } from "./components/quick-chips";
import { KnowledgeChat } from "./components/knowledge-chat";
import type { ChatMessage } from "@/types";
import { BookOpen } from "lucide-react";

export default function KnowledgePage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [sending, setSending] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleAsk = useCallback(async (question: string) => {
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sessionId: "",
      role: "user",
      content: question,
      suggestion: null,
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setSending(true);

    try {
      const res = await fetch("/api/knowledge/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      const data = await res.json();

      // 模拟思考延迟
      await new Promise((resolve) => setTimeout(resolve, 1200));

      const assistantMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sessionId: "",
        role: "assistant",
        content: data.answer,
        suggestion: null,
        createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (error) {
      console.error("Knowledge query failed:", error);
    } finally {
      setSending(false);
    }
  }, []);

  return (
    <div className="max-w-3xl mx-auto h-[calc(100vh-120px)] flex flex-col">
      {/* Header */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-blue-50 mb-3">
          <BookOpen className="h-7 w-7 text-blue-600" />
        </div>
        <h1 className="text-2xl font-bold text-foreground">30天MVP场景速赢计划</h1>
        <p className="text-sm text-muted-foreground mt-1">
          我是高顿咨询 AI MVP 产品经理，关于「30天MVP场景速赢计划」的任何问题，我帮你即时解答 💬
        </p>
      </div>

      {/* Chat Area */}
      <div ref={scrollRef} className="flex-1 overflow-auto mb-4">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-muted-foreground py-12">
            <p className="text-sm">👋 欢迎来到 30天MVP场景速赢计划 产品知识问答</p>
            <p className="text-xs text-muted-foreground/60 mt-1">
              可以从下方的预设问题开始，或者直接输入你想了解的问题
            </p>
          </div>
        ) : (
          <KnowledgeChat messages={messages} sending={sending} />
        )}
      </div>

      {/* Quick Chips + Input */}
      <div className="bg-white border rounded-xl p-4 shadow-sm space-y-3">
        <QuickChips onSelect={handleAsk} disabled={sending} />
        <KnowledgeInput onSend={handleAsk} disabled={sending} />
      </div>
    </div>
  );
}

function KnowledgeInput({
  onSend,
  disabled,
}: {
  onSend: (question: string) => void;
  disabled: boolean;
}) {
  const [value, setValue] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setValue("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="输入你的问题..."
        disabled={disabled}
        className="flex-1 h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50"
      />
      <button
        type="submit"
        disabled={!value.trim() || disabled}
        className="inline-flex items-center justify-center h-10 px-4 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 disabled:opacity-50 transition-colors"
      >
        {disabled ? "思考中..." : "提问"}
      </button>
    </form>
  );
}
