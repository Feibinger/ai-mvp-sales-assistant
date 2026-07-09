"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { Lightbulb, UserCircle, Bot } from "lucide-react";
import { SuggestionTip } from "./suggestion-tip";
import type { ChatMessage } from "@/types";

interface ChatBubbleProps {
  message: ChatMessage;
  isLast: boolean;
}

export function ChatBubble({ message, isLast }: ChatBubbleProps) {
  const [showSuggestion, setShowSuggestion] = useState(false);
  const isUser = message.role === "user";

  return (
    <div className={cn("flex gap-3", isUser ? "justify-end" : "justify-start")}>
      {/* Avatar */}
      {!isUser && (
        <div className="h-8 w-8 rounded-full bg-red-100 flex items-center justify-center shrink-0 mt-1">
          <Bot className="h-4 w-4 text-red-500" />
        </div>
      )}

      <div className={cn("max-w-[75%]", isUser ? "items-end" : "items-start")}>
        {/* Role Label */}
        <div className={cn("flex items-center gap-2 mb-1", isUser && "justify-end")}>
          <span className="text-xs text-muted-foreground">
            {isUser ? "销售顾问 · 我" : "客户方 · CFO 张总"}
          </span>
        </div>

        {/* Bubble */}
        <div className="flex items-start gap-2">
          {!isUser && (
            <button
              onClick={() => setShowSuggestion(!showSuggestion)}
              className={cn(
                "shrink-0 mt-1 p-1 rounded-full transition-all",
                message.suggestion
                  ? "text-yellow-500 hover:bg-yellow-50 cursor-pointer"
                  : "text-muted-foreground/20 cursor-default"
              )}
              title="查看建议话术"
            >
              <Lightbulb className="h-4 w-4" />
            </button>
          )}

          <div>
            <div
              className={cn(
                "rounded-xl px-4 py-3 text-sm leading-relaxed",
                isUser
                  ? "bg-primary text-primary-foreground rounded-tr-sm"
                  : "bg-white border rounded-tl-sm shadow-sm"
              )}
            >
              <p className="whitespace-pre-wrap">{message.content}</p>
            </div>

            {/* Suggestion */}
            {!isUser && showSuggestion && message.suggestion && (
              <div className="mt-2">
                <SuggestionTip content={message.suggestion} />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* User Avatar */}
      {isUser && (
        <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0 mt-1">
          <UserCircle className="h-4 w-4 text-blue-500" />
        </div>
      )}
    </div>
  );
}
