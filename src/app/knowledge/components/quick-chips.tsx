"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { Sparkles } from "lucide-react";

interface QuickChipsProps {
  onSelect: (question: string) => void;
  disabled: boolean;
}

const PRESET_QUESTIONS = [
  { id: "1", text: "项目概述与核心目标", icon: "📋" },
  { id: "2", text: "项目报价是多少？", icon: "💰" },
  { id: "3", text: "三个阶段的培训内容", icon: "📚" },
  { id: "4", text: "有哪些成功案例？", icon: "🏅" },
  { id: "5", text: "是否需要IT部门参与？", icon: "💻" },
  { id: "6", text: "项目能保证落地智能体吗？", icon: "⚠️" },
];

export function QuickChips({ onSelect, disabled }: QuickChipsProps) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <Sparkles className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
      <span className="text-xs text-muted-foreground mr-1">快捷提问：</span>
      {PRESET_QUESTIONS.map((q) => (
        <button
          key={q.id}
          onClick={() => onSelect(q.text)}
          disabled={disabled}
          className={cn(
            "inline-flex items-center gap-1 rounded-full border bg-muted/50 px-3 py-1 text-xs transition-colors",
            disabled
              ? "opacity-50 cursor-not-allowed"
              : "hover:bg-blue-50 hover:border-blue-200 hover:text-blue-700 cursor-pointer"
          )}
        >
          <span>{q.icon}</span>
          <span>{q.text}</span>
        </button>
      ))}
    </div>
  );
}
