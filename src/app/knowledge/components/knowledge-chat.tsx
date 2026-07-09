"use client";

import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { cn } from "@/lib/utils";
import { Bot, UserCircle } from "lucide-react";
import type { ChatMessage } from "@/types";

interface KnowledgeChatProps {
  messages: ChatMessage[];
  sending: boolean;
}

export function KnowledgeChat({ messages, sending }: KnowledgeChatProps) {
  return (
    <div className="space-y-6">
      {messages.map((msg) => (
        <div
          key={msg.id}
          className={cn(
            "flex gap-4",
            msg.role === "user" ? "justify-end" : "justify-start"
          )}
        >
          {msg.role === "assistant" && (
            <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0 mt-1">
              <Bot className="h-4 w-4 text-blue-600" />
            </div>
          )}

          <div className={cn("max-w-[85%]", msg.role === "user" && "order-first")}>
            <div
              className={cn(
                "text-xs mb-1",
                msg.role === "user" ? "text-right text-muted-foreground" : "text-muted-foreground"
              )}
            >
              {msg.role === "user" ? "我" : "AI MVP 产品经理"}
            </div>
            <div
              className={cn(
                "rounded-xl px-5 py-4",
                msg.role === "user"
                  ? "bg-primary text-primary-foreground rounded-tr-sm"
                  : "bg-white border rounded-tl-sm shadow-sm"
              )}
            >
              {msg.role === "assistant" ? (
                <div className="prose prose-sm max-w-none prose-headings:text-foreground prose-p:text-foreground/80 prose-strong:text-foreground prose-li:text-foreground/80 prose-blockquote:border-l-blue-400 prose-blockquote:text-muted-foreground prose-table:text-sm prose-th:bg-muted prose-code:text-blue-600 prose-code:bg-blue-50 prose-code:px-1 prose-code:py-0.5 prose-code:rounded">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {msg.content}
                  </ReactMarkdown>
                </div>
              ) : (
                <p className="text-sm">{msg.content}</p>
              )}
            </div>
          </div>

          {msg.role === "user" && (
            <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0 mt-1">
              <UserCircle className="h-4 w-4 text-blue-500" />
            </div>
          )}
        </div>
      ))}

      {sending && (
        <div className="flex gap-4">
          <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
            <Bot className="h-4 w-4 text-blue-600" />
          </div>
          <div className="bg-white border rounded-xl rounded-tl-sm px-5 py-4 shadow-sm">
            <span className="typing-cursor text-sm text-muted-foreground">
              AI 正在整理回答
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
