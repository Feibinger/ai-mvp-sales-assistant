"use client";

import React, { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ChatBubble } from "./chat-bubble";
import { LoadingSpinner } from "@/components/shared/loading-spinner";
import { Send, MessageSquareText } from "lucide-react";
import type { ChatMessage } from "@/types";

interface ChatAreaProps {
  messages: ChatMessage[];
  onSend: (content: string) => void;
  sending: boolean;
  sessionActive: boolean;
}

export function ChatArea({ messages, onSend, sending, sessionActive }: ChatAreaProps) {
  const [inputValue, setInputValue] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  // 自动滚动到底部
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    const trimmed = inputValue.trim();
    if (!trimmed || sending) return;
    onSend(trimmed);
    setInputValue("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-3 border-b">
        <CardTitle className="text-base flex items-center gap-2">
          <MessageSquareText className="h-4 w-4 text-primary" />
          模拟对话
          {sessionActive && (
            <span className="text-xs font-normal text-muted-foreground ml-2">
              · AI 扮演客户方（CFO / 财务总监）
            </span>
          )}
        </CardTitle>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col p-0 overflow-hidden">
        {/* Messages */}
        <div ref={scrollRef} className="flex-1 overflow-auto p-6">
          {!sessionActive ? (
            <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
              <MessageSquareText className="h-16 w-16 text-muted-foreground/20 mb-4" />
              <p className="text-sm">请在左侧配置演练参数</p>
              <p className="text-xs text-muted-foreground/60 mt-1">
                然后点击「启动 AI 模拟演练」开始
              </p>
            </div>
          ) : messages.length === 0 ? (
            <div className="flex items-center justify-center h-full">
              <LoadingSpinner size="md" />
            </div>
          ) : (
            <div className="space-y-6">
              {messages.map((msg, index) => (
                <ChatBubble
                  key={msg.id}
                  message={msg}
                  isLast={index === messages.length - 1}
                />
              ))}
              {sending && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground pl-2">
                  <span className="typing-cursor text-primary text-xs">
                    AI 正在思考
                  </span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Input */}
        {sessionActive && (
          <div className="border-t p-4">
            <div className="flex gap-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="输入你的回复... (Enter 发送)"
                disabled={sending}
                className="flex-1"
              />
              <Button
                onClick={handleSend}
                disabled={!inputValue.trim() || sending}
                size="icon"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
