"use client";

import { useState } from "react";
import { mockLearningOutcomes } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import {
  Target,
  TrendingUp,
  BarChart3,
  FileText,
  Video,
  Code,
  MessageSquare,
  BarChart2,
  ChevronDown,
} from "lucide-react";
import { motion } from "framer-motion";

const competencyColors = {
  "critical-thinking": { bg: "bg-info/10", text: "text-info", bar: "bg-info" },
  "creative-thinking": {
    bg: "bg-accent/10",
    text: "text-accent",
    bar: "bg-accent",
  },
  "effective-communication": {
    bg: "bg-warning/10",
    text: "text-warning",
    bar: "bg-warning",
  },
  "effective-interaction": {
    bg: "bg-primary/10",
    text: "text-primary",
    bar: "bg-primary",
  },
};

const contextIcons = {
  spoken: MessageSquare,
  written: FileText,
  video: Video,
  code: Code,
  chat: MessageSquare,
  poll: BarChart2,
};

const mockAssessments = [
  {
    id: "a-1",
    lo: "CT-01",
    loName: "Evaluating Evidence",
    score: 4,
    maxScore: 5,
    comment:
      "Strong analysis of the causal claims in the article. Consider also addressing potential confounding variables.",
    contextType: "spoken" as const,
    context: "Spoke for 45s during case study discussion",
    date: "Apr 23",
    course: "CS 110",
  },
  {
    id: "a-2",
    lo: "CT-02",
    loName: "Identifying Assumptions",
    score: 3,
    maxScore: 5,
    comment:
      "Good identification of stated assumptions. Work on identifying unstated assumptions in the argument.",
    contextType: "written" as const,
    context: "Pre-class assignment paragraph 3",
    date: "Apr 22",
    course: "CS 110",
  },
  {
    id: "a-3",
    lo: "CR-01",
    loName: "Generating Alternatives",
    score: 5,
    maxScore: 5,
    comment:
      "Excellent creative approach in the breakout session. Your alternative methodology was well-structured and novel.",
    contextType: "spoken" as const,
    context: "Breakout group presentation",
    date: "Apr 21",
    course: "CS 120",
  },
  {
    id: "a-4",
    lo: "EC-01",
    loName: "Structuring Arguments",
    score: 3,
    maxScore: 5,
    comment:
      "Argument structure could be improved. Consider the Toulmin model for organizing your claims and evidence.",
    contextType: "poll" as const,
    context: "Poll response: methodology selection",
    date: "Apr 20",
    course: "CS 130",
  },
  {
    id: "a-5",
    lo: "EI-01",
    loName: "Collaborative Reasoning",
    score: 4,
    maxScore: 5,
    comment:
      "Built well on Isabella's point about Bayesian analysis. Showed effective integration of diverse perspectives.",
    contextType: "chat" as const,
    context: "Chat contribution during debate",
    date: "Apr 19",
    course: "CS 110",
  },
];

export default function AssessmentsPage() {
  const [expandedLO, setExpandedLO] = useState<string | null>(null);

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">
          Outcome Index
        </h1>
        <p className="mt-1 text-muted">
          Your learning outcomes across all courses and semesters
        </p>
      </div>

      {/* Competency Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {(
          [
            "critical-thinking",
            "creative-thinking",
            "effective-communication",
            "effective-interaction",
          ] as const
        ).map((comp) => {
          const outcomes = mockLearningOutcomes.filter(
            (lo) => lo.competency === comp
          );
          const avgScore =
            outcomes.reduce((sum, lo) => sum + (lo.score ?? 0), 0) /
            (outcomes.length || 1);

          return (
            <div
              key={comp}
              className="rounded-2xl border border-border bg-white p-5 space-y-3"
            >
              <div
                className={cn(
                  "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium",
                  competencyColors[comp].bg,
                  competencyColors[comp].text
                )}
              >
                <Target className="h-3 w-3" />
                {comp
                  .split("-")
                  .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                  .join(" ")}
              </div>
              <div className="flex items-end gap-2">
                <span className="text-3xl font-semibold">
                  {avgScore.toFixed(1)}
                </span>
                <span className="text-sm text-muted mb-1">/5.0</span>
              </div>
              <div className="h-2 bg-surface rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(avgScore / 5) * 100}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className={cn(
                    "h-full rounded-full",
                    competencyColors[comp].bar
                  )}
                />
              </div>
              <p className="text-xs text-muted">
                {outcomes.reduce((sum, lo) => sum + lo.assessmentCount, 0)}{" "}
                assessments across {outcomes.length} outcomes
              </p>
            </div>
          );
        })}
      </div>

      {/* Learning Outcomes Detail */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Learning Outcomes</h2>
        <div className="rounded-2xl border border-border bg-white divide-y divide-border overflow-hidden">
          {mockLearningOutcomes.map((lo) => (
            <div key={lo.id}>
              <button
                onClick={() =>
                  setExpandedLO(expandedLO === lo.id ? null : lo.id)
                }
                className="w-full flex items-center gap-4 p-4 text-left hover:bg-surface/50 transition-colors"
              >
                <div
                  className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold shrink-0",
                    competencyColors[lo.competency].bg,
                    competencyColors[lo.competency].text
                  )}
                >
                  {lo.score?.toFixed(1)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-muted">
                      {lo.code}
                    </span>
                    <span className="font-medium text-sm">{lo.name}</span>
                  </div>
                  <p className="text-xs text-muted mt-0.5 truncate">
                    {lo.description}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <div className="text-right">
                    <p className="text-xs text-muted">
                      {lo.assessmentCount} assessments
                    </p>
                  </div>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 text-muted transition-transform",
                      expandedLO === lo.id && "rotate-180"
                    )}
                  />
                </div>
              </button>

              {/* Expanded view */}
              {expandedLO === lo.id && (
                <div className="px-4 pb-4 pt-0 space-y-3 bg-surface/30">
                  {/* Score histogram placeholder */}
                  <div className="flex items-center gap-1 h-16">
                    {[1, 2, 3, 4, 5].map((score) => {
                      const count = mockAssessments.filter(
                        (a) => a.lo === lo.code && a.score === score
                      ).length;
                      return (
                        <div
                          key={score}
                          className="flex-1 flex flex-col items-center justify-end h-full"
                        >
                          <div
                            className={cn(
                              "w-full rounded-t",
                              competencyColors[lo.competency].bar
                            )}
                            style={{
                              height: `${Math.max(
                                4,
                                (count / Math.max(1, lo.assessmentCount)) * 100
                              )}%`,
                              opacity: count > 0 ? 1 : 0.2,
                            }}
                          />
                          <span className="text-[10px] text-muted mt-1">
                            {score}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Recent assessments */}
                  <div className="space-y-2">
                    {mockAssessments
                      .filter((a) => a.lo === lo.code)
                      .map((assessment) => {
                        const CtxIcon =
                          contextIcons[assessment.contextType];
                        return (
                          <div
                            key={assessment.id}
                            className="rounded-xl bg-white border border-border p-3"
                          >
                            <div className="flex items-center justify-between mb-1">
                              <div className="flex items-center gap-2 text-xs">
                                <CtxIcon className="h-3.5 w-3.5 text-muted" />
                                <span className="text-muted">
                                  {assessment.context}
                                </span>
                              </div>
                              <div className="flex items-center gap-2 text-xs">
                                <span className="text-muted">
                                  {assessment.course}
                                </span>
                                <span className="font-semibold">
                                  {assessment.score}/{assessment.maxScore}
                                </span>
                              </div>
                            </div>
                            <p className="text-sm text-foreground/80 leading-relaxed">
                              {assessment.comment}
                            </p>
                            <span className="text-[10px] text-muted mt-1 block">
                              {assessment.date}
                            </span>
                          </div>
                        );
                      })}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Recent Assessments Feed */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Recent Feedback</h2>
        <div className="space-y-3">
          {mockAssessments.map((assessment) => {
            const CtxIcon = contextIcons[assessment.contextType];
            return (
              <div
                key={assessment.id}
                className="rounded-2xl border border-border bg-white p-4"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface text-xs font-medium">
                      <CtxIcon className="h-3 w-3 text-muted" />
                      {assessment.contextType}
                    </div>
                    <span className="text-xs font-mono text-muted">
                      {assessment.lo}
                    </span>
                    <span className="text-xs text-muted">
                      {assessment.loName}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted">
                      {assessment.course}
                    </span>
                    <span className="text-sm font-semibold">
                      {assessment.score}/{assessment.maxScore}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-foreground/80 leading-relaxed">
                  {assessment.comment}
                </p>
                <div className="flex items-center gap-2 mt-2 text-xs text-muted">
                  <span>{assessment.context}</span>
                  <span>&middot;</span>
                  <span>{assessment.date}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
