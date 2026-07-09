"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn, formatDate } from "@/lib/utils";
import type { ScoringRecord } from "@/types";
import { History } from "lucide-react";

interface ScoreHistoryProps {
  records: ScoringRecord[];
}

const LEVEL_STYLES: Record<string, { color: string; icon: string }> = {
  S: { color: "bg-green-50 text-green-700 border-green-200", icon: "🏆" },
  A: { color: "bg-yellow-50 text-yellow-700 border-yellow-200", icon: "⭐" },
  B: { color: "bg-orange-50 text-orange-700 border-orange-200", icon: "📋" },
  C: { color: "bg-red-50 text-red-700 border-red-200", icon: "🌱" },
};

export function ScoreHistory({ records }: ScoreHistoryProps) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <History className="h-4 w-4 text-muted-foreground" />
          打分历史
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-[500px] px-6 pb-6">
          {records.length === 0 ? (
            <div className="py-8 text-center text-sm text-muted-foreground">
              暂无打分记录，完成打分后将在此展示
            </div>
          ) : (
            <div className="space-y-3">
              {records.map((record) => {
                const style = LEVEL_STYLES[record.level] || LEVEL_STYLES.C;
                return (
                  <div
                    key={record.id}
                    className="rounded-lg border bg-white p-4 space-y-2 hover:shadow-sm transition-shadow"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-sm">
                        {record.companyName || "未关联企业"}
                      </span>
                      <Badge
                        variant="outline"
                        className={cn("text-xs", style.color)}
                      >
                        {style.icon} {record.level}级 · {record.totalScore}分
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {record.salesAction}
                    </p>
                    <p className="text-[10px] text-muted-foreground/60">
                      {formatDate(record.createdAt)}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
