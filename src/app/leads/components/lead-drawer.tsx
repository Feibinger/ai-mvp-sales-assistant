"use client";

import React from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { ExternalLink, Calendar, Globe, Building2 } from "lucide-react";
import { cn, formatDate } from "@/lib/utils";
import type { Lead } from "@/types";
import { EventTypeLabels, EventTypeColors } from "@/types";

interface LeadDrawerProps {
  lead: Lead | null;
  open: boolean;
  onClose: () => void;
}

export function LeadDrawer({ lead, open, onClose }: LeadDrawerProps) {
  if (!lead) return null;

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent side="right" className="w-[520px] sm:max-w-[520px] p-0">
        <ScrollArea className="h-full">
          <div className="p-6">
            <SheetHeader className="mb-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-12 w-12 rounded-lg bg-blue-50 flex items-center justify-center">
                  <Building2 className="h-6 w-6 text-blue-500" />
                </div>
                <div>
                  <SheetTitle className="text-xl">{lead.companyName}</SheetTitle>
                  <SheetDescription className="text-xs mt-0.5">
                    线索详情
                  </SheetDescription>
                </div>
              </div>
            </SheetHeader>

            {/* Meta Info */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="space-y-1">
                <span className="text-xs text-muted-foreground">事件类型</span>
                <div>
                  <Badge
                    variant="outline"
                    className={cn("text-xs", EventTypeColors[lead.eventType])}
                  >
                    {EventTypeLabels[lead.eventType]}
                  </Badge>
                </div>
              </div>
              <div className="space-y-1">
                <span className="text-xs text-muted-foreground">来源渠道</span>
                <p className="text-sm font-medium flex items-center gap-1.5">
                  <Globe className="h-3.5 w-3.5 text-muted-foreground" />
                  {lead.sourceChannel}
                </p>
              </div>
              <div className="space-y-1">
                <span className="text-xs text-muted-foreground">捕获时间</span>
                <p className="text-sm font-medium flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                  {formatDate(lead.capturedAt)}
                </p>
              </div>
            </div>

            <Separator className="mb-6" />

            {/* Event Summary */}
            <div className="mb-6">
              <h4 className="text-sm font-semibold mb-2">事件摘要</h4>
              <p className="text-sm text-foreground/80 leading-relaxed">
                {lead.eventSummary}
              </p>
            </div>

            {/* Original Text */}
            <div className="mb-6">
              <h4 className="text-sm font-semibold mb-2">原文抓取片段</h4>
              <div className="rounded-md bg-muted/50 border p-4">
                <p className="text-sm text-foreground/70 leading-relaxed whitespace-pre-line">
                  {lead.originalText || "暂无原文抓取内容"}
                </p>
              </div>
            </div>

            {/* Original Link */}
            {lead.originalLink && (
              <div className="mb-6">
                <h4 className="text-sm font-semibold mb-2">原始链接</h4>
                <a
                  href={lead.originalLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  {lead.originalLink}
                </a>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-3 pt-4 border-t">
              <Button
                variant="default"
                size="sm"
                className="flex-1"
                onClick={() => {
                  // Jump to scoring
                  window.location.href = `/scoring?company=${encodeURIComponent(lead.companyName)}`;
                }}
              >
                对该线索进行商机判定
              </Button>
              <Button variant="outline" size="sm">
                标记为已处理
              </Button>
            </div>
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
