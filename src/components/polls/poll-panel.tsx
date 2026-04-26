"use client";

import { cn } from "@/lib/utils";
import type { Poll } from "@/types";
import { BarChart2, RotateCcw, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

interface PollPanelProps {
  poll: Poll;
  onVote: (optionId: string) => void;
  onRepoll: () => void;
  selectedOptionId: string | null;
}

export default function PollPanel({
  poll,
  onVote,
  onRepoll,
  selectedOptionId,
}: PollPanelProps) {
  const totalVotes = poll.options.reduce((sum, o) => sum + o.votes, 0);
  const maxVotes = Math.max(...poll.options.map((o) => o.votes));

  return (
    <div className="rounded-2xl border border-border bg-white overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-border">
        <div className="flex items-center gap-2">
          <BarChart2 className="h-4 w-4 text-primary" />
          <h3 className="font-semibold text-sm">Live Poll</h3>
        </div>
        <div className="flex items-center gap-2">
          {poll.isGradable && (
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-warning/10 text-warning font-medium">
              Gradable
            </span>
          )}
          <button
            onClick={onRepoll}
            className="flex items-center gap-1 text-xs text-info hover:underline"
          >
            <RotateCcw className="h-3 w-3" />
            Repoll
          </button>
        </div>
      </div>

      {/* Question */}
      <div className="px-5 py-4">
        <p className="text-sm font-medium leading-relaxed">{poll.question}</p>
      </div>

      {/* Options */}
      <div className="px-5 pb-5 space-y-2">
        {poll.options.map((option) => {
          const percentage =
            totalVotes > 0 ? Math.round((option.votes / totalVotes) * 100) : 0;
          const isSelected = selectedOptionId === option.id;
          const isWinning = option.votes === maxVotes && totalVotes > 0;

          return (
            <button
              key={option.id}
              onClick={() => onVote(option.id)}
              className={cn(
                "relative w-full text-left rounded-xl p-3 border transition-all overflow-hidden",
                isSelected
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/30"
              )}
            >
              {/* Background bar */}
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${percentage}%` }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className={cn(
                  "absolute inset-y-0 left-0",
                  isWinning ? "bg-accent/10" : "bg-surface"
                )}
              />
              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {isSelected && (
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                  )}
                  <span className="text-sm">{option.text}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted">
                    {option.votes} votes
                  </span>
                  <span
                    className={cn(
                      "text-sm font-semibold",
                      isWinning ? "text-accent" : "text-muted"
                    )}
                  >
                    {percentage}%
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Footer */}
      <div className="px-5 py-3 border-t border-border bg-surface/50 text-xs text-muted">
        {totalVotes} of {poll.totalParticipants} participants responded
      </div>
    </div>
  );
}
