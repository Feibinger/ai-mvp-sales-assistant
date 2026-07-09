"use client";

import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Building2, ExternalLink } from "lucide-react";
import { cn, formatDate } from "@/lib/utils";
import type { Lead } from "@/types";
import { EventTypeLabels, EventTypeColors } from "@/types";

interface LeadsTableProps {
  leads: Lead[];
  loading: boolean;
  onSelectLead: (lead: Lead) => void;
}

export function LeadsTable({ leads, loading, onSelectLead }: LeadsTableProps) {
  if (loading) {
    return (
      <div className="rounded-lg border bg-white">
        <div className="p-8 text-center text-muted-foreground">
          <div className="animate-spin h-6 w-6 border-2 border-blue-500 border-t-transparent rounded-full mx-auto mb-3" />
          加载线索数据中...
        </div>
      </div>
    );
  }

  if (leads.length === 0) {
    return (
      <div className="rounded-lg border bg-white p-16 text-center">
        <div className="h-16 w-16 rounded-2xl bg-blue-50 flex items-center justify-center mx-auto mb-4">
          <Building2 className="h-8 w-8 text-blue-400" />
        </div>
        <p className="text-base font-medium text-foreground mb-1">暂无巡航线索</p>
        <p className="text-sm text-muted-foreground mb-4">
          点击右上角「触发全网巡航」从公开网页实时抓取 AI + 财经商机
        </p>
        <div className="text-xs text-muted-foreground/60 space-y-1">
          <p>数据源包括：财经科技媒体 RSS、招标公告平台、企业新闻聚合页</p>
          <p>系统会自动过滤与 AI / 智能财务 / RPA / 风控 相关的商机线索</p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-lg border bg-white">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead className="w-[220px]">企业名称</TableHead>
            <TableHead className="w-[120px]">事件类型</TableHead>
            <TableHead>事件摘要</TableHead>
            <TableHead className="w-[180px]">来源渠道</TableHead>
            <TableHead className="w-[160px]">捕获时间</TableHead>
            <TableHead className="w-[60px]"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {leads.map((lead) => (
            <TableRow
              key={lead.id}
              className="cursor-pointer group"
              onClick={() => onSelectLead(lead)}
            >
              <TableCell>
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-md bg-blue-50 flex items-center justify-center shrink-0">
                    <Building2 className="h-4 w-4 text-blue-500" />
                  </div>
                  <span className="font-medium text-foreground group-hover:text-primary transition-colors">
                    {lead.companyName}
                  </span>
                </div>
              </TableCell>
              <TableCell>
                <Badge
                  variant="outline"
                  className={cn(
                    "text-xs font-medium",
                    EventTypeColors[lead.eventType]
                  )}
                >
                  {EventTypeLabels[lead.eventType]}
                </Badge>
              </TableCell>
              <TableCell>
                <p className="text-sm text-foreground/80 line-clamp-1 max-w-md">
                  {lead.eventSummary}
                </p>
              </TableCell>
              <TableCell>
                <span className="text-xs text-muted-foreground">
                  {lead.sourceChannel}
                </span>
              </TableCell>
              <TableCell>
                <span className="text-xs text-muted-foreground">
                  {formatDate(lead.capturedAt)}
                </span>
              </TableCell>
              <TableCell>
                <ExternalLink className="h-3.5 w-3.5 text-muted-foreground/30 group-hover:text-primary transition-colors" />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
