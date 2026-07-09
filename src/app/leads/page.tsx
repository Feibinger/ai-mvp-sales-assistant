"use client";

import React, { useState, useEffect, useCallback } from "react";
import { PatrolBar } from "./components/patrol-bar";
import { LeadsTable } from "./components/leads-table";
import { LeadDrawer } from "./components/lead-drawer";
import type { Lead } from "@/types";

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastPatrolTime, setLastPatrolTime] = useState("2026-07-09 09:30");
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // 加载线索列表
  const fetchLeads = useCallback(async () => {
    try {
      const res = await fetch("/api/leads");
      const data = await res.json();
      setLeads(data);
    } catch (error) {
      console.error("Failed to fetch leads:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  // 手动巡检
  const handlePatrol = useCallback(async () => {
    try {
      const res = await fetch("/api/leads/patrol", { method: "POST" });
      const data = await res.json();
      setLastPatrolTime(data.patrolTime);
      // 如果有新线索，添加到列表
      if (data.newLeads?.length > 0) {
        setLeads((prev) => [...data.newLeads, ...prev]);
      }
      // 返回统计数据
      return data.stats ?? null;
    } catch (error) {
      console.error("Patrol failed:", error);
      return null;
    }
  }, []);

  const handleSelectLead = useCallback((lead: Lead) => {
    setSelectedLead(lead);
    setDrawerOpen(true);
  }, []);

  return (
    <div className="space-y-6 max-w-[1400px] mx-auto">
      <PatrolBar lastPatrolTime={lastPatrolTime} onPatrol={handlePatrol} />

      <LeadsTable
        leads={leads}
        loading={loading}
        onSelectLead={handleSelectLead}
      />

      {/* 统计信息 */}
      <div className="flex items-center gap-4 text-xs text-muted-foreground">
        <span>
          共 <span className="font-medium text-foreground">{leads.length}</span> 条巡航线索
        </span>
        <span>·</span>
        <span>
          AI培训{" "}
          <span className="font-medium text-foreground">
            {leads.filter((l) => l.eventType === "BIDDING").length}
          </span>{" "}
          条
        </span>
        <span>·</span>
        <span>
          AI咨询/项目{" "}
          <span className="font-medium text-foreground">
            {leads.filter((l) => l.eventType === "AI_RELEASE").length}
          </span>{" "}
          条
        </span>
      </div>

      <LeadDrawer
        lead={selectedLead}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />
    </div>
  );
}
