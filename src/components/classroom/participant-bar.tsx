"use client";

import { cn } from "@/lib/utils";
import type { Participant, ReactionType } from "@/types";
import { Hand, Mic, MicOff, Eye, EyeOff } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const reactionEmojis: Record<ReactionType, string> = {
  smile: "\u{1F60A}",
  frown: "\u{1F641}",
  laugh: "\u{1F602}",
  agree: "\u{1F44D}",
  disagree: "\u{1F44E}",
  confused: "\u{1F615}",
};

const talkTimeColors = {
  low: "ring-talk-low",
  mid: "ring-talk-mid",
  high: "ring-talk-high",
};

interface ParticipantBarProps {
  participants: Participant[];
  showTalkTime: boolean;
  onFeature: (id: string) => void;
  featuredId: string | null;
}

export default function ParticipantBar({
  participants,
  showTalkTime,
  onFeature,
  featuredId,
}: ParticipantBarProps) {
  return (
    <div className="flex gap-2 px-3 py-2 bg-black/95 overflow-x-auto">
      {participants.map((p) => (
        <button
          key={p.id}
          onClick={() => onFeature(p.id)}
          className={cn(
            "relative shrink-0 flex flex-col items-center group",
            featuredId === p.id && "scale-105"
          )}
        >
          {/* Video tile */}
          <div
            className={cn(
              "relative w-[88px] h-[66px] rounded-lg overflow-hidden border-2 transition-all duration-200",
              p.isSpeaking
                ? "border-success"
                : featuredId === p.id
                ? "border-accent"
                : "border-transparent",
              showTalkTime && `ring-2 ${talkTimeColors[p.talkTimeLevel]}`
            )}
          >
            {/* Avatar placeholder */}
            <div
              className={cn(
                "w-full h-full flex items-center justify-center text-white font-medium text-sm",
                p.role === "instructor"
                  ? "bg-gradient-to-br from-primary to-primary-light"
                  : "bg-gradient-to-br from-gray-600 to-gray-700"
              )}
            >
              {p.initials}
            </div>

            {/* Mute indicator */}
            <div className="absolute bottom-1 right-1">
              {p.isMuted ? (
                <MicOff className="h-3 w-3 text-danger" />
              ) : (
                <Mic className="h-3 w-3 text-success" />
              )}
            </div>

            {/* Focus indicator */}
            {showTalkTime && !p.isFocused && (
              <div className="absolute top-1 right-1">
                <EyeOff className="h-3 w-3 text-warning" />
              </div>
            )}

            {/* Hand raise */}
            <AnimatePresence>
              {p.handRaised && (
                <motion.div
                  initial={{ scale: 0, y: 10 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0, y: 10 }}
                  className="absolute top-1 left-1"
                >
                  <Hand className="h-4 w-4 text-warning" />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Reaction overlay */}
            <AnimatePresence>
              {p.reaction && (
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  className="absolute inset-0 flex items-center justify-center bg-black/40 text-2xl"
                >
                  {reactionEmojis[p.reaction]}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Instructor badge */}
            {p.role === "instructor" && (
              <div className="absolute top-1 left-1 px-1 py-0.5 bg-accent text-white text-[9px] font-bold rounded uppercase">
                Prof
              </div>
            )}
          </div>

          {/* Name */}
          <span className="mt-1 text-[10px] text-white/70 truncate w-[88px] text-center">
            {p.name.split(" ")[0]}
          </span>

          {/* Talk time bar */}
          {showTalkTime && (
            <div className="w-16 h-1 mt-0.5 bg-white/10 rounded-full overflow-hidden">
              <div
                className={cn(
                  "h-full rounded-full transition-all",
                  p.talkTimeLevel === "low"
                    ? "bg-talk-low"
                    : p.talkTimeLevel === "high"
                    ? "bg-talk-high"
                    : "bg-talk-mid"
                )}
                style={{
                  width: `${Math.min(100, (p.talkTimeSeconds / 300) * 100)}%`,
                }}
              />
            </div>
          )}
        </button>
      ))}
    </div>
  );
}
