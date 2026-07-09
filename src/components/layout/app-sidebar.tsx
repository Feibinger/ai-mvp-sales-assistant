"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Radar,
  Target,
  MessageSquareText,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  BarChart3,
} from "lucide-react";

const NAV_ITEMS = [
  {
    href: "/leads",
    label: "线索挖掘",
    icon: Radar,
    description: "AI 定时巡检",
  },
  {
    href: "/scoring",
    label: "商机判定",
    icon: Target,
    description: "智能打分评级",
  },
  {
    href: "/practice",
    label: "模拟演练",
    icon: MessageSquareText,
    description: "异议应答训练",
  },
  {
    href: "/knowledge",
    label: "知识问答",
    icon: BookOpen,
    description: "30天MVP速赢计划",
  },
];


export function AppSidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "flex flex-col border-r bg-sidebar text-sidebar-foreground transition-all duration-300",
        collapsed ? "w-[68px]" : "w-[240px]"
      )}
    >
      {/* Logo */}
      <div className="flex h-14 items-center justify-between px-4">
        <Link
          href="/leads"
          className={cn(
            "flex items-center gap-3 overflow-hidden transition-opacity",
            collapsed && "opacity-0 w-0"
          )}
        >
          <BarChart3 className="h-7 w-7 text-blue-400 shrink-0" />
          <span className="text-sm font-bold whitespace-nowrap">
            AI MVP 销售助手
          </span>
        </Link>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed(!collapsed)}
          className="h-8 w-8 text-sidebar-foreground hover:bg-sidebar-hover shrink-0"
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </Button>
      </div>

      <Separator className="bg-sidebar-hover" />

      {/* Main Navigation */}
      <ScrollArea className="flex-1 px-3 py-4">
        <nav className="flex flex-col gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link key={item.href} href={item.href}>
                <div
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-all duration-200 group",
                    isActive
                      ? "bg-sidebar-active text-white font-medium shadow-sm"
                      : "text-sidebar-foreground/70 hover:bg-sidebar-hover hover:text-sidebar-foreground"
                  )}
                  title={collapsed ? item.label : undefined}
                >
                  <item.icon
                    className={cn(
                      "h-5 w-5 shrink-0",
                      isActive ? "text-white" : "text-sidebar-foreground/50"
                    )}
                  />
                  {!collapsed && (
                    <div className="flex flex-col overflow-hidden">
                      <span className="text-sm leading-tight">{item.label}</span>
                      <span className="text-[10px] text-sidebar-foreground/40 leading-tight">
                        {item.description}
                      </span>
                    </div>
                  )}
                </div>
              </Link>
            );
          })}
        </nav>
      </ScrollArea>
    </aside>
  );
}
