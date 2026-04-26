"use client";

import { useState, useCallback } from "react";
import ParticipantBar from "@/components/classroom/participant-bar";
import Stage from "@/components/classroom/stage";
import ChatPanel from "@/components/chat/chat-panel";
import TimelinePanel from "@/components/timeline/timeline-panel";
import PollPanel from "@/components/polls/poll-panel";
import BreakoutPanel from "@/components/breakout/breakout-panel";
import {
  mockParticipants,
  mockChatMessages,
  mockPoll,
  mockBreakoutGroups,
  mockLessonPlan,
} from "@/lib/mock-data";
import type { ReactionType, ChatMessage } from "@/types";
import {
  BarChart2,
  Users,
  Eye,
  EyeOff,
  Mic,
  MicOff,
  Hand,
  Video,
  VideoOff,
  Settings,
  MonitorSpeaker,
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function ClassroomPage() {
  const [showTalkTime, setShowTalkTime] = useState(false);
  const [featuredId, setFeaturedId] = useState<string | null>("p-3");
  const [showTimeline, setShowTimeline] = useState(true);
  const [showChat, setShowChat] = useState(true);
  const [showPoll, setShowPoll] = useState(false);
  const [showBreakout, setShowBreakout] = useState(false);
  const [chatMessages, setChatMessages] = useState(mockChatMessages);
  const [pollVote, setPollVote] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [handRaised, setHandRaised] = useState(false);

  const participants = mockParticipants;
  const featuredParticipant =
    participants.find((p) => p.id === featuredId) ?? null;

  const handleSendChat = useCallback((content: string) => {
    const newMsg: ChatMessage = {
      id: `c-${Date.now()}`,
      userId: "p-0",
      userName: "Prof. Aisha Khan",
      content,
      timestamp: new Date(),
      isFeatured: false,
      isTagged: false,
    };
    setChatMessages((prev) => [...prev, newMsg]);
  }, []);

  const handleReaction = useCallback((type: ReactionType) => {
    console.log("Reaction:", type);
  }, []);

  const handleFeatureMessage = useCallback((id: string) => {
    setChatMessages((prev) =>
      prev.map((m) =>
        m.id === id ? { ...m, isFeatured: !m.isFeatured } : m
      )
    );
  }, []);

  return (
    <div className="flex h-screen bg-gray-950">
      {/* Timeline Sidebar */}
      {showTimeline && (
        <TimelinePanel
          lessonPlan={mockLessonPlan}
          onStepClick={(id) => console.log("Step:", id)}
          activeStepId="s-3"
        />
      )}

      {/* Main classroom area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <div className="flex items-center justify-between px-4 py-2 bg-gray-900 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span className="text-white text-sm font-medium">
              CS 110 &mdash; Research Methodology Critique
            </span>
            <span className="text-white/40 text-xs">16 students</span>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setShowTimeline(!showTimeline)}
              className={cn(
                "p-2 rounded-lg transition-colors",
                showTimeline
                  ? "bg-white/10 text-white"
                  : "text-white/50 hover:text-white"
              )}
              title="Toggle Timeline"
            >
              <MonitorSpeaker className="h-4 w-4" />
            </button>
            <button
              onClick={() => setShowTalkTime(!showTalkTime)}
              className={cn(
                "p-2 rounded-lg transition-colors",
                showTalkTime
                  ? "bg-white/10 text-white"
                  : "text-white/50 hover:text-white"
              )}
              title="Toggle Talk Time (T)"
            >
              <BarChart2 className="h-4 w-4" />
            </button>
            <button
              onClick={() => setShowBreakout(!showBreakout)}
              className={cn(
                "p-2 rounded-lg transition-colors",
                showBreakout
                  ? "bg-white/10 text-white"
                  : "text-white/50 hover:text-white"
              )}
              title="Breakout Rooms"
            >
              <Users className="h-4 w-4" />
            </button>
            <button
              onClick={() => {
                setShowPoll(!showPoll);
              }}
              className={cn(
                "p-2 rounded-lg transition-colors",
                showPoll
                  ? "bg-white/10 text-white"
                  : "text-white/50 hover:text-white"
              )}
              title="Toggle Poll"
            >
              <BarChart2 className="h-4 w-4" />
            </button>
            <button
              onClick={() => setShowChat(!showChat)}
              className={cn(
                "p-2 rounded-lg transition-colors",
                showChat
                  ? "bg-white/10 text-white"
                  : "text-white/50 hover:text-white"
              )}
              title="Toggle Chat"
            >
              <Eye className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Participant bar */}
        <ParticipantBar
          participants={participants}
          showTalkTime={showTalkTime}
          onFeature={setFeaturedId}
          featuredId={featuredId}
        />

        {/* Stage + overlays */}
        <div className="flex-1 relative">
          <Stage featuredParticipant={featuredParticipant} panes={2} />

          {/* Poll overlay */}
          {showPoll && (
            <div className="absolute bottom-4 left-4 right-4 max-w-xl mx-auto">
              <PollPanel
                poll={mockPoll}
                onVote={setPollVote}
                onRepoll={() => setPollVote(null)}
                selectedOptionId={pollVote}
              />
            </div>
          )}

          {/* Breakout overlay */}
          {showBreakout && (
            <div className="absolute top-4 right-4 w-[420px]">
              <BreakoutPanel
                groups={mockBreakoutGroups}
                isActive={true}
                timeRemaining={483}
                onStop={() => setShowBreakout(false)}
                onAddTime={() => {}}
                onVisit={(id) => console.log("Visit:", id)}
                onListen={(id) => console.log("Listen:", id)}
              />
            </div>
          )}
        </div>

        {/* Bottom toolbar */}
        <div className="flex items-center justify-center gap-2 py-3 bg-gray-900 border-t border-white/10">
          <button
            onClick={() => setIsMuted(!isMuted)}
            className={cn(
              "flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-all",
              isMuted
                ? "bg-danger/20 text-danger hover:bg-danger/30"
                : "bg-white/10 text-white hover:bg-white/20"
            )}
          >
            {isMuted ? (
              <MicOff className="h-4 w-4" />
            ) : (
              <Mic className="h-4 w-4" />
            )}
            {isMuted ? "Unmute" : "Mute"}
          </button>

          <button
            onClick={() => setIsVideoOn(!isVideoOn)}
            className={cn(
              "flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-all",
              !isVideoOn
                ? "bg-danger/20 text-danger hover:bg-danger/30"
                : "bg-white/10 text-white hover:bg-white/20"
            )}
          >
            {isVideoOn ? (
              <Video className="h-4 w-4" />
            ) : (
              <VideoOff className="h-4 w-4" />
            )}
            {isVideoOn ? "Camera" : "Start Video"}
          </button>

          <button
            onClick={() => setHandRaised(!handRaised)}
            className={cn(
              "flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-all",
              handRaised
                ? "bg-warning/20 text-warning hover:bg-warning/30"
                : "bg-white/10 text-white hover:bg-white/20"
            )}
          >
            <Hand className="h-4 w-4" />
            {handRaised ? "Lower Hand" : "Raise Hand"}
          </button>

          <div className="w-px h-8 bg-white/10 mx-2" />

          <button className="p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors">
            <Settings className="h-4 w-4" />
          </button>

          <button className="px-4 py-2.5 rounded-full bg-danger text-white text-sm font-medium hover:bg-danger/90 transition-colors">
            Leave Class
          </button>
        </div>
      </div>

      {/* Chat Sidebar */}
      {showChat && (
        <div className="w-[320px] shrink-0">
          <ChatPanel
            messages={chatMessages}
            onSend={handleSendChat}
            onReaction={handleReaction}
            onFeatureMessage={handleFeatureMessage}
          />
        </div>
      )}
    </div>
  );
}
