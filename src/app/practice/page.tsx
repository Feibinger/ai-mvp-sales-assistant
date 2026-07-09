"use client";

import React, { useState, useCallback } from "react";
import { ConfigPanel } from "./components/config-panel";
import { ChatArea } from "./components/chat-area";
import type { PracticeConfig, ChatMessage } from "@/types";

export default function PracticePage() {
  const [config, setConfig] = useState<PracticeConfig | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [sessionStarted, setSessionStarted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleStartSession = useCallback(
    async (cfg: PracticeConfig) => {
      setConfig(cfg);
      setSessionStarted(true);
      setMessages([]);
      setSending(true);

      try {
        // 调用 API 获取开场白
        const res = await fetch("/api/practice", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            config: cfg,
            messageCount: 0,
            message: "",
          }),
        });
        const data = await res.json();

        const assistantMsg: ChatMessage = {
          id: Date.now().toString(),
          sessionId: "",
          role: "assistant",
          content: data.reply,
          suggestion: data.suggestion || null,
          createdAt: new Date().toISOString(),
        };
        setMessages([assistantMsg]);
      } catch (error) {
        console.error("Start session failed:", error);
      } finally {
        setSending(false);
      }
    },
    []
  );

  const handleSendMessage = useCallback(
    async (content: string) => {
      if (!config) return;

      const userMsg: ChatMessage = {
        id: Date.now().toString(),
        sessionId: "",
        role: "user",
        content,
        suggestion: null,
        createdAt: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, userMsg]);
      setSending(true);

      try {
        const res = await fetch("/api/practice", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            config,
            messageCount: messages.length + 1,
            message: content,
          }),
        });
        const data = await res.json();

        // 模拟流式延迟
        await new Promise((resolve) => setTimeout(resolve, 800));

        const assistantMsg: ChatMessage = {
          id: (Date.now() + 1).toString(),
          sessionId: "",
          role: "assistant",
          content: data.reply,
          suggestion: data.suggestion || null,
          createdAt: new Date().toISOString(),
        };
        setMessages((prev) => [...prev, assistantMsg]);
      } catch (error) {
        console.error("Send message failed:", error);
      } finally {
        setSending(false);
      }
    },
    [config, messages.length]
  );

  const handleReset = useCallback(() => {
    setSessionStarted(false);
    setMessages([]);
    setConfig(null);
  }, []);

  return (
    <div className="space-y-4 max-w-[1600px] mx-auto h-[calc(100vh-120px)]">
      <div>
        <h1 className="text-2xl font-bold text-foreground">拜访准备与模拟演练</h1>
        <p className="text-sm text-muted-foreground mt-1">
          AI 扮演客户方角色，模拟真实沟通场景，预演异议应答
        </p>
      </div>

      <div className="flex gap-6 h-full">
        {/* 左侧配置区 30% */}
        <div className="w-[30%] min-w-[340px] shrink-0">
          <ConfigPanel
            onStart={handleStartSession}
            onReset={handleReset}
            disabled={sessionStarted && messages.length > 0}
          />
        </div>

        {/* 右侧对话区 70% */}
        <div className="flex-1">
          <ChatArea
            messages={messages}
            onSend={handleSendMessage}
            sending={sending}
            sessionActive={sessionStarted}
          />
        </div>
      </div>
    </div>
  );
}
