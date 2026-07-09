"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import type { ScoreResult as ScoreResultType } from "@/types";

interface ScoreResultProps {
  result: ScoreResultType;
}

const LEVEL_ICONS: Record<string, string> = {
  S: "🏆",
  A: "⭐",
  B: "📋",
  C: "🌱",
};

export function ScoreResult({ result }: ScoreResultProps) {
  return (
    <Card className="border-2">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center justify-between">
          <span>判定结果</span>
          <Badge className={cn("text-sm px-4 py-1 border", result.color)}>
            {LEVEL_ICONS[result.level]} {result.levelLabel}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* 总分 */}
        <div className="text-center py-3 bg-muted/50 rounded-lg">
          <div className="text-3xl font-bold text-primary">
            {result.totalScore}
            <span className="text-base font-normal text-muted-foreground ml-1">
              分
            </span>
          </div>
          <div className="text-xs text-muted-foreground mt-1">
            加权总分 = ①×20% + ②×25% + ③×20% + ④×20% + ⑤×15%
          </div>
        </div>

        <Separator />

        {/* 销售动作 */}
        <div className="space-y-2">
          <h4 className="text-sm font-semibold">销售动作</h4>
          <div className={cn("rounded-md border px-4 py-3", result.color)}>
            <p className="text-sm font-medium">
              {LEVEL_ICONS[result.level]} {result.salesAction}
            </p>
          </div>
        </div>

        {/* 话术建议 */}
        <div className="space-y-2">
          <h4 className="text-sm font-semibold">话术建议</h4>
          <div className="rounded-md bg-muted/50 border px-4 py-3">
            <p className="text-sm text-foreground/80 leading-relaxed italic">
              💬 「{result.talkScript}」
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
