"use client";

import { cn } from "@/lib/utils";
import type { BreakoutGroup } from "@/types";
import {
  Eye,
  Headphones,
  Pin,
  Users,
  Clock,
  StopCircle,
  PlusCircle,
} from "lucide-react";
import { useState } from "react";

const talkTimeAvgColors = {
  good: "text-success",
  average: "text-info",
  quiet: "text-warning",
  silent: "text-danger",
};

const talkTimeDistColors = {
  balanced: "text-success",
  uneven: "text-warning",
  imbalanced: "text-danger",
};

interface BreakoutPanelProps {
  groups: BreakoutGroup[];
  isActive: boolean;
  timeRemaining: number;
  onStop: () => void;
  onAddTime: () => void;
  onVisit: (groupId: string) => void;
  onListen: (groupId: string) => void;
}

export default function BreakoutPanel({
  groups,
  isActive,
  timeRemaining,
  onStop,
  onAddTime,
  onVisit,
  onListen,
}: BreakoutPanelProps) {
  const [activeTab, setActiveTab] = useState<
    "groups" | "questions" | "answers"
  >("groups");
  const [pinnedGroups, setPinnedGroups] = useState<Set<string>>(new Set());

  const togglePin = (groupId: string) => {
    setPinnedGroups((prev) => {
      const next = new Set(prev);
      if (next.has(groupId)) next.delete(groupId);
      else next.add(groupId);
      return next;
    });
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <div className="rounded-2xl border border-border bg-white overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-border bg-primary/5">
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-primary" />
          <h3 className="font-semibold text-sm">Breakout Control Room</h3>
        </div>
        {isActive && (
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 text-sm font-mono">
              <Clock className="h-3.5 w-3.5 text-muted" />
              <span
                className={cn(
                  "font-semibold",
                  timeRemaining < 60 ? "text-danger" : "text-foreground"
                )}
              >
                {formatTime(timeRemaining)}
              </span>
            </div>
            <button
              onClick={onAddTime}
              className="flex items-center gap-1 text-xs text-info hover:underline"
            >
              <PlusCircle className="h-3 w-3" />
              +1 min
            </button>
            <button
              onClick={onStop}
              className="flex items-center gap-1 text-xs text-danger hover:underline"
            >
              <StopCircle className="h-3 w-3" />
              Stop
            </button>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border">
        {(["groups", "questions", "answers"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "flex-1 py-2.5 text-xs font-medium capitalize transition-colors",
              activeTab === tab
                ? "text-primary border-b-2 border-primary"
                : "text-muted hover:text-foreground"
            )}
          >
            {tab === "groups" ? "Group List" : tab}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="divide-y divide-border max-h-[400px] overflow-y-auto">
        {activeTab === "groups" &&
          groups.map((group) => (
            <div
              key={group.id}
              className={cn(
                "px-5 py-3",
                pinnedGroups.has(group.id) && "bg-accent/5"
              )}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-sm">{group.name}</span>
                  <span className="text-xs text-muted">
                    {group.participants.length} students
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => onVisit(group.id)}
                    className="p-1.5 rounded-lg hover:bg-surface transition-colors"
                    title="Visit group"
                  >
                    <Eye className="h-3.5 w-3.5 text-muted" />
                  </button>
                  <button
                    onClick={() => onListen(group.id)}
                    className="p-1.5 rounded-lg hover:bg-surface transition-colors"
                    title="Listen in"
                  >
                    <Headphones className="h-3.5 w-3.5 text-muted" />
                  </button>
                  <button
                    onClick={() => togglePin(group.id)}
                    className="p-1.5 rounded-lg hover:bg-surface transition-colors"
                    title="Pin group"
                  >
                    <Pin
                      className={cn(
                        "h-3.5 w-3.5",
                        pinnedGroups.has(group.id)
                          ? "text-accent fill-accent"
                          : "text-muted"
                      )}
                    />
                  </button>
                </div>
              </div>

              {/* Metrics */}
              <div className="flex items-center gap-4 text-xs">
                <div>
                  <span className="text-muted">Talk Time: </span>
                  <span
                    className={cn(
                      "font-medium capitalize",
                      talkTimeAvgColors[group.talkTimeAvg]
                    )}
                  >
                    {group.talkTimeAvg}
                  </span>
                </div>
                <div>
                  <span className="text-muted">Distribution: </span>
                  <span
                    className={cn(
                      "font-medium capitalize",
                      talkTimeDistColors[group.talkTimeDist]
                    )}
                  >
                    {group.talkTimeDist}
                  </span>
                </div>
              </div>

              {/* Progress */}
              <div className="mt-2">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-muted">Workbook Progress</span>
                  <span className="font-medium">
                    {group.workbookProgress}%
                  </span>
                </div>
                <div className="h-1.5 bg-surface rounded-full overflow-hidden">
                  <div
                    className="h-full bg-accent rounded-full transition-all"
                    style={{ width: `${group.workbookProgress}%` }}
                  />
                </div>
              </div>

              {/* Participants */}
              <div className="flex gap-1 mt-2">
                {group.participants.map((p) => (
                  <div
                    key={p.id}
                    className="w-6 h-6 rounded-full bg-gradient-to-br from-gray-400 to-gray-500 flex items-center justify-center text-white text-[8px] font-medium"
                    title={p.name}
                  >
                    {p.initials}
                  </div>
                ))}
              </div>
            </div>
          ))}

        {activeTab === "questions" && (
          <div className="p-5 text-center text-sm text-muted">
            <p>3 questions assigned to breakout groups</p>
            <div className="mt-3 space-y-2">
              {["Q1: Identify methodology flaws", "Q2: Propose alternatives", "Q3: Design a study"].map(
                (q, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-2 rounded-lg bg-surface text-left"
                  >
                    <span className="text-xs flex-1">{q}</span>
                    <div className="w-20 h-1.5 bg-border rounded-full overflow-hidden">
                      <div
                        className="h-full bg-accent rounded-full"
                        style={{ width: `${(i + 1) * 33}%` }}
                      />
                    </div>
                    <span className="text-[10px] text-muted">
                      {i + 1}/4 groups
                    </span>
                  </div>
                )
              )}
            </div>
          </div>
        )}

        {activeTab === "answers" && (
          <div className="p-5 text-center text-sm text-muted">
            <p>Answers will appear here as groups submit their responses.</p>
          </div>
        )}
      </div>
    </div>
  );
}
