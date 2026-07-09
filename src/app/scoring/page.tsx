"use client";

import React, { useState, useCallback, useEffect } from "react";
import { ScoringForm } from "./components/scoring-form";
import { ScoreResult } from "./components/score-result";
import type { ScoreOption, ScoreResult as ScoreResultType } from "@/types";
import { calculateScore } from "@/lib/scoring-engine";

export default function ScoringPage() {
  const [dimensions, setDimensions] = useState<{
    revenue: ScoreOption | "";
    contact: ScoreOption | "";
    history: ScoreOption | "";
    ai: ScoreOption | "";
    visit: ScoreOption | "";
  }>({
    revenue: "",
    contact: "",
    history: "",
    ai: "",
    visit: "",
  });

  const [result, setResult] = useState<ScoreResultType | null>(null);
  const [saving, setSaving] = useState(false);

  // 监听所有维度变化，实时计算
  useEffect(() => {
    const allSelected = Object.values(dimensions).every((v) => v !== "");
    if (allSelected) {
      setResult(
        calculateScore(dimensions as {
          revenue: ScoreOption;
          contact: ScoreOption;
          history: ScoreOption;
          ai: ScoreOption;
          visit: ScoreOption;
        })
      );
    } else {
      setResult(null);
    }
  }, [dimensions]);

  const handleSave = useCallback(async () => {
    if (!result) return;
    setSaving(true);
    try {
      await fetch("/api/scoring", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          dimensions,
          totalScore: result.totalScore,
          level: result.level,
          salesAction: result.salesAction,
        }),
      });
    } catch (error) {
      console.error("Failed to save scoring:", error);
    } finally {
      setSaving(false);
    }
  }, [result, dimensions]);

  const handleDimensionChange = useCallback(
    (key: string, value: ScoreOption) => {
      setDimensions((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const handleReset = useCallback(() => {
    setDimensions({ revenue: "", contact: "", history: "", ai: "", visit: "" });
    setResult(null);
  }, []);

  return (
    <div className="space-y-6 max-w-[900px] mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-foreground">商机智能判定</h1>
        <p className="text-sm text-muted-foreground mt-1">
          基于五大维度加权评分，智能判定商机等级并给出销售动作建议
        </p>
      </div>

      <ScoringForm
        dimensions={dimensions}
        onChange={handleDimensionChange}
        onReset={handleReset}
        onSave={handleSave}
        result={result}
        saving={saving}
      />

      {result && <ScoreResult result={result} />}
    </div>
  );
}
