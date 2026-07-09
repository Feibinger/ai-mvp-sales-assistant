"use client";

import React, { useState, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { PracticeConfig, ClientStyle } from "@/types";
import { ClientStyleLabels } from "@/types";
import { Play, RotateCcw, Settings2 } from "lucide-react";

interface ConfigPanelProps {
  onStart: (config: PracticeConfig) => void;
  onReset: () => void;
  disabled: boolean;
}

const DEFAULT_CONTEXT = `[2026-07-05 14:30] 张总：最近我们财务共享中心在做数字化转型规划，AI这块我们内部也讨论过。不过说实话，市面上做AI的公司太多了，我们也不知道怎么选。

[2026-07-05 14:32] 我（销售）：张总，我们专门做财经领域的AI解决方案，已经服务了多家500强企业。

[2026-07-05 14:35] 张总：我看了你们的资料，功能看起来还行。但我比较关心落地效果——我们财务团队30多个人，如果上了系统用不起来，我也没法跟老板交代。

[2026-07-05 14:38] 我（销售）：我们有完整的陪跑服务，确保团队能真正用起来。

[2026-07-05 14:40] 张总：这样吧，你下周过来一趟，我们当面聊。对了，我们IT总监王总也会参加，他对AI技术比较挑剔。`;

export function ConfigPanel({ onStart, onReset, disabled }: ConfigPanelProps) {
  const [clientContext, setClientContext] = useState(DEFAULT_CONTEXT);
  const [clientStyle, setClientStyle] = useState<ClientStyle>("aggressive");
  const [visitGoal, setVisitGoal] = useState("推高客单价AI模块");

  const handleStart = useCallback(() => {
    onStart({ clientContext, clientStyle, visitGoal });
  }, [clientContext, clientStyle, visitGoal, onStart]);

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-3">
        <CardTitle className="text-base flex items-center gap-2">
          <Settings2 className="h-4 w-4 text-muted-foreground" />
          演练配置
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col gap-5 overflow-auto">
        {/* 历史聊天记录 */}
        <div className="space-y-2">
          <Label className="text-xs font-medium text-muted-foreground">
            对接人历史聊天记录 / 关注要点
          </Label>
          <Textarea
            value={clientContext}
            onChange={(e) => setClientContext(e.target.value)}
            placeholder="粘贴对接人历史聊天记录..."
            className="min-h-[200px] text-xs leading-relaxed resize-none"
          />
        </div>

        {/* 客户沟通风格 */}
        <div className="space-y-2">
          <Label className="text-xs font-medium text-muted-foreground">
            客户沟通风格
          </Label>
          <Select
            value={clientStyle}
            onValueChange={(value) => setClientStyle(value as ClientStyle)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {(
                Object.entries(ClientStyleLabels) as [ClientStyle, string][]
              ).map(([key, label]) => (
                <SelectItem key={key} value={key}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* 拜访核心目标 */}
        <div className="space-y-2">
          <Label className="text-xs font-medium text-muted-foreground">
            本次拜访核心目标
          </Label>
          <Input
            value={visitGoal}
            onChange={(e) => setVisitGoal(e.target.value)}
            placeholder="例如：推高客单价AI模块"
          />
        </div>

        {/* 操作按钮 */}
        <div className="mt-auto pt-4 border-t flex gap-3">
          <Button onClick={handleStart} className="flex-1 gap-2" size="sm">
            <Play className="h-4 w-4" />
            启动 AI 模拟演练
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={onReset}
            disabled={!disabled}
            className="gap-1"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            重置
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
