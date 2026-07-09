"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DIMENSIONS } from "@/lib/scoring-engine";
import type { ScoreOption, ScoreResult } from "@/types";
import { Save, RotateCcw } from "lucide-react";

interface ScoringFormProps {
  dimensions: Record<string, ScoreOption | "">;
  onChange: (key: string, value: ScoreOption) => void;
  onReset: () => void;
  onSave: () => void;
  result: ScoreResult | null;
  saving: boolean;
}

export function ScoringForm({
  dimensions,
  onChange,
  onReset,
  onSave,
  result,
  saving,
}: ScoringFormProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex items-center justify-between">
          <span>商机维度评分</span>
          {result && (
            <span className="text-sm font-normal text-muted-foreground">
              实时总分预览：
              <span className="text-xl font-bold text-primary ml-1">
                {result.totalScore}
              </span>
              <span className="text-sm ml-1">分</span>
            </span>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        {DIMENSIONS.map((dim) => (
          <div key={dim.key} className="space-y-2">
            <Label className="text-sm font-medium">
              {dim.name}
            </Label>
            <Select
              value={dimensions[dim.key] || undefined}
              onValueChange={(value) => onChange(dim.key, value as ScoreOption)}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="-- 请选择 --" />
              </SelectTrigger>
              <SelectContent>
                {dim.options.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        ))}

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4 border-t">
          <Button
            onClick={onSave}
            disabled={!result || saving}
            className="flex-1 gap-2"
          >
            <Save className="h-4 w-4" />
            {saving ? "保存中..." : "保存打分结果"}
          </Button>
          <Button
            variant="outline"
            onClick={onReset}
            className="gap-2"
          >
            <RotateCcw className="h-4 w-4" />
            重置
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
