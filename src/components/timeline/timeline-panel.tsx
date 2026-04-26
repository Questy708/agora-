"use client";

import { cn } from "@/lib/utils";
import type { LessonPlan, TimelineStep } from "@/types";
import {
  MessageSquare,
  BarChart2,
  Users,
  BookOpen,
  ClipboardList,
  Lightbulb,
  ChevronRight,
  Clock,
  StickyNote,
} from "lucide-react";
import { useState } from "react";

const stepIcons: Record<TimelineStep["type"], typeof MessageSquare> = {
  discussion: MessageSquare,
  poll: BarChart2,
  breakout: Users,
  lecture: BookOpen,
  review: ClipboardList,
  activity: Lightbulb,
};

function getPacingColor(step: TimelineStep): string {
  if (step.status !== "active") return "";
  const ratio = step.elapsedMinutes / step.durationMinutes;
  if (ratio <= 0.8) return "text-success";
  if (ratio <= 1.0) return "text-warning";
  return "text-danger";
}

interface TimelinePanelProps {
  lessonPlan: LessonPlan;
  onStepClick: (stepId: string) => void;
  activeStepId: string | null;
}

export default function TimelinePanel({
  lessonPlan,
  onStepClick,
  activeStepId,
}: TimelinePanelProps) {
  const [expandedNotes, setExpandedNotes] = useState<string | null>(null);

  const totalElapsed = lessonPlan.steps.reduce(
    (sum, s) => sum + s.elapsedMinutes,
    0
  );

  return (
    <div className="flex flex-col h-full bg-white border-r border-border w-[280px]">
      {/* Header */}
      <div className="px-4 py-3 border-b border-border">
        <p className="text-xs text-muted font-medium uppercase tracking-wider">
          {lessonPlan.courseTitle}
        </p>
        <h3 className="font-semibold text-sm mt-0.5">
          Lesson {lessonPlan.lessonNumber}: {lessonPlan.title}
        </h3>
        <div className="flex items-center gap-2 mt-2 text-xs text-muted">
          <Clock className="h-3 w-3" />
          {totalElapsed}/{lessonPlan.totalDurationMinutes} min
          <div className="flex-1 h-1 bg-surface rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all"
              style={{
                width: `${(totalElapsed / lessonPlan.totalDurationMinutes) * 100}%`,
              }}
            />
          </div>
        </div>
      </div>

      {/* Steps */}
      <div className="flex-1 overflow-y-auto">
        {lessonPlan.steps.map((step, i) => {
          const Icon = stepIcons[step.type];
          const isActive = step.id === activeStepId || step.status === "active";

          return (
            <div key={step.id}>
              <button
                onClick={() => onStepClick(step.id)}
                className={cn(
                  "w-full flex items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-surface/50",
                  isActive && "bg-primary/5"
                )}
              >
                {/* Step indicator */}
                <div className="flex flex-col items-center pt-0.5">
                  <div
                    className={cn(
                      "w-7 h-7 rounded-lg flex items-center justify-center shrink-0",
                      step.status === "completed"
                        ? "bg-success/10 text-success"
                        : isActive
                        ? "bg-primary/10 text-primary"
                        : "bg-surface text-muted"
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                  {i < lessonPlan.steps.length - 1 && (
                    <div
                      className={cn(
                        "w-px flex-1 mt-1",
                        step.status === "completed"
                          ? "bg-success/30"
                          : "bg-border"
                      )}
                      style={{ minHeight: "16px" }}
                    />
                  )}
                </div>

                {/* Step content */}
                <div className="flex-1 min-w-0 pb-2">
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        "text-sm font-medium",
                        step.status === "completed"
                          ? "text-muted"
                          : isActive
                          ? "text-primary"
                          : "text-foreground"
                      )}
                    >
                      {step.title}
                    </span>
                    <ChevronRight
                      className={cn(
                        "h-3.5 w-3.5 shrink-0",
                        isActive ? "text-primary" : "text-muted/50"
                      )}
                    />
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span
                      className={cn(
                        "text-xs",
                        getPacingColor(step) || "text-muted"
                      )}
                    >
                      {isActive
                        ? `${step.elapsedMinutes}/${step.durationMinutes} min`
                        : `${step.durationMinutes} min`}
                    </span>
                    <span className="text-[10px] text-muted capitalize rounded-full bg-surface px-2 py-0.5">
                      {step.type}
                    </span>
                  </div>

                  {/* Instructor notes toggle */}
                  {step.instructorNotes && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setExpandedNotes(
                          expandedNotes === step.id ? null : step.id
                        );
                      }}
                      className="flex items-center gap-1 mt-1.5 text-[10px] text-info hover:underline"
                    >
                      <StickyNote className="h-3 w-3" />
                      Instructor Notes
                    </button>
                  )}
                </div>
              </button>

              {/* Expanded notes */}
              {expandedNotes === step.id && step.instructorNotes && (
                <div className="mx-4 mb-2 ml-14 p-2.5 bg-info/5 border border-info/20 rounded-lg text-xs text-foreground/70 leading-relaxed">
                  {step.instructorNotes}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
