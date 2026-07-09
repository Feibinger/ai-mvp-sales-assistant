"use client";

import React from "react";
import { Lightbulb } from "lucide-react";

interface SuggestionTipProps {
  content: string;
}

export function SuggestionTip({ content }: SuggestionTipProps) {
  return (
    <div className="rounded-lg border border-yellow-200 bg-yellow-50/70 px-4 py-3">
      <div className="flex items-center gap-1.5 mb-2">
        <Lightbulb className="h-3.5 w-3.5 text-yellow-600" />
        <span className="text-xs font-semibold text-yellow-700">
          AI 建议话术
        </span>
      </div>
      <div className="text-xs text-foreground/70 leading-relaxed whitespace-pre-wrap">
        {content}
      </div>
    </div>
  );
}
