"use client";

import React, { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { RefreshCw, Clock, Radio, CheckCircle2, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export interface PatrolStats {
  totalSources: number;
  sourcesSucceeded: number;
  sourcesFailed: number;
  rawArticlesFound: number;
  newLeadsCount: number;
  errors: string[];
}

interface PatrolBarProps {
  lastPatrolTime: string;
  onPatrol: () => Promise<PatrolStats | null>;
}

export function PatrolBar({ lastPatrolTime, onPatrol }: PatrolBarProps) {
  const [patrolling, setPatrolling] = useState(false);
  const [lastStats, setLastStats] = useState<PatrolStats | null>(null);

  const handlePatrol = useCallback(async () => {
    if (patrolling) return;
    setPatrolling(true);
    try {
      const stats = await onPatrol();
      setLastStats(stats);
    } finally {
      setPatrolling(false);
    }
  }, [patrolling, onPatrol]);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">线索实时巡航池</h1>
          <p className="text-sm text-muted-foreground mt-1">
            AI 定时巡检自动抓取公开项目信息，实时监控潜在商机
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>上次巡检：</span>
            <span className="font-medium text-foreground">{lastPatrolTime}</span>
          </div>

          <Button
            onClick={handlePatrol}
            disabled={patrolling}
            variant="default"
            size="sm"
            className="gap-2"
          >
            <RefreshCw
              className={cn("h-4 w-4", patrolling && "animate-spin")}
            />
            {patrolling ? "正在扫描公开数据源..." : "触发全网巡航"}
          </Button>
        </div>
      </div>

      {/* 巡航统计条 */}
      {lastStats && (
        <div className="flex items-center gap-4 text-xs bg-white border rounded-lg px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <Radio className="h-3.5 w-3.5 text-blue-500" />
            <span className="text-muted-foreground">扫描数据源</span>
            <span className="font-semibold text-foreground">{lastStats.totalSources}</span>
            <span className="text-muted-foreground">个</span>
          </div>
          <span className="text-border">|</span>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-green-500" />
            <span className="text-muted-foreground">成功</span>
            <span className="font-semibold text-green-600">{lastStats.sourcesSucceeded}</span>
          </div>
          <span className="text-border">|</span>
          <div className="flex items-center gap-1.5">
            <XCircle className="h-3.5 w-3.5 text-red-400" />
            <span className="text-muted-foreground">失败</span>
            <span className="font-semibold text-red-500">{lastStats.sourcesFailed}</span>
          </div>
          <span className="text-border">|</span>
          <div className="flex items-center gap-1.5">
            <span className="text-muted-foreground">抓取文章</span>
            <span className="font-semibold text-foreground">{lastStats.rawArticlesFound}</span>
            <span className="text-muted-foreground">篇</span>
          </div>
          <span className="text-border">|</span>
          <Badge
            variant={lastStats.newLeadsCount > 0 ? "default" : "secondary"}
            className="text-xs"
          >
            {lastStats.newLeadsCount > 0
              ? `+${lastStats.newLeadsCount} 条新线索入库`
              : "无新增线索"}
          </Badge>
        </div>
      )}
    </div>
  );
}
