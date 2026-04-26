"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import type { ChatMessage, ReactionType } from "@/types";
import { Send, Star, Tag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const reactions: { type: ReactionType; emoji: string }[] = [
  { type: "smile", emoji: "\u{1F60A}" },
  { type: "laugh", emoji: "\u{1F602}" },
  { type: "agree", emoji: "\u{1F44D}" },
  { type: "disagree", emoji: "\u{1F44E}" },
  { type: "confused", emoji: "\u{1F615}" },
  { type: "frown", emoji: "\u{1F641}" },
];

interface ChatPanelProps {
  messages: ChatMessage[];
  onSend: (content: string) => void;
  onReaction: (type: ReactionType) => void;
  onFeatureMessage: (id: string) => void;
}

export default function ChatPanel({
  messages,
  onSend,
  onReaction,
  onFeatureMessage,
}: ChatPanelProps) {
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    onSend(input.trim());
    setInput("");
  };

  return (
    <div className="flex flex-col h-full bg-white border-l border-border">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <h3 className="font-semibold text-sm">Chat</h3>
        <span className="text-xs text-muted">{messages.length} messages</span>
      </div>

      {/* Reactions bar */}
      <div className="flex items-center gap-1 px-4 py-2 border-b border-border">
        {reactions.map((r) => (
          <button
            key={r.type}
            onClick={() => onReaction(r.type)}
            className="p-1.5 rounded-lg hover:bg-surface transition-colors text-lg"
            title={r.type}
          >
            {r.emoji}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "group rounded-xl p-3 text-sm",
                msg.isFeatured
                  ? "bg-accent/10 border border-accent/30"
                  : "bg-surface"
              )}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-medium text-xs">{msg.userName}</span>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => onFeatureMessage(msg.id)}
                    className="p-1 rounded hover:bg-white/80"
                    title="Feature on stage"
                  >
                    <Star
                      className={cn(
                        "h-3 w-3",
                        msg.isFeatured
                          ? "fill-accent text-accent"
                          : "text-muted"
                      )}
                    />
                  </button>
                  <button className="p-1 rounded hover:bg-white/80" title="Tag">
                    <Tag
                      className={cn(
                        "h-3 w-3",
                        msg.isTagged ? "text-info" : "text-muted"
                      )}
                    />
                  </button>
                </div>
              </div>
              <p className="text-foreground/80 leading-relaxed">
                {msg.content}
              </p>
              <span className="text-[10px] text-muted mt-1 block">
                {msg.timestamp.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Input */}
      <div className="px-4 py-3 border-t border-border">
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Type a message..."
            className="flex-1 rounded-xl bg-surface px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20 placeholder:text-muted"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className="rounded-xl bg-primary p-2.5 text-white disabled:opacity-30 hover:bg-primary-light transition-colors"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
