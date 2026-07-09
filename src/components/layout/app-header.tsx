"use client";

import React from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { UserAvatar } from "./user-avatar";

export function AppHeader() {
  return (
    <header className="flex h-14 items-center justify-between border-b bg-white px-6">
      {/* 全局搜索 */}
      <div className="relative w-full max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="搜索企业、线索、商机..."
          className="pl-9 h-9 bg-muted/50 border-0 focus-visible:ring-1 text-sm w-full"
        />
      </div>

      {/* 右侧 */}
      <div className="flex items-center gap-4">
        {/* 快捷信息 */}
        <div className="hidden lg:flex items-center gap-1.5 text-xs text-muted-foreground bg-blue-50 px-3 py-1.5 rounded-full">
          <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
          系统在线 · 数据更新至今日 09:30
        </div>

        {/* 用户头像 */}
        <UserAvatar />
      </div>
    </header>
  );
}
