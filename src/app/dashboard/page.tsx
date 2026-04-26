"use client";

import { cn } from "@/lib/utils";
import {
  BarChart3,
  TrendingUp,
  Users,
  Clock,
  MessageSquare,
  Hand,
  Eye,
  Target,
} from "lucide-react";
import { motion } from "framer-motion";

const engagementMetrics = [
  {
    label: "Avg Talk Time",
    value: "4:32",
    unit: "min/session",
    change: "+12%",
    positive: true,
    icon: MessageSquare,
  },
  {
    label: "Hand Raises",
    value: "3.2",
    unit: "avg/session",
    change: "+8%",
    positive: true,
    icon: Hand,
  },
  {
    label: "Chat Contributions",
    value: "7.1",
    unit: "avg/session",
    change: "+22%",
    positive: true,
    icon: MessageSquare,
  },
  {
    label: "Focus Score",
    value: "94%",
    unit: "avg window focus",
    change: "-2%",
    positive: false,
    icon: Eye,
  },
];

const studentEngagement = [
  { name: "Aisha K.", talkTime: 85, handRaises: 4, chats: 12, focus: 98 },
  { name: "Ben L.", talkTime: 45, handRaises: 1, chats: 3, focus: 87 },
  { name: "Clara M.", talkTime: 72, handRaises: 3, chats: 8, focus: 95 },
  { name: "David N.", talkTime: 90, handRaises: 5, chats: 15, focus: 99 },
  { name: "Elena O.", talkTime: 30, handRaises: 0, chats: 2, focus: 72 },
  { name: "Felix P.", talkTime: 60, handRaises: 2, chats: 6, focus: 91 },
  { name: "Grace Q.", talkTime: 55, handRaises: 2, chats: 5, focus: 88 },
  { name: "Hassan R.", talkTime: 20, handRaises: 0, chats: 1, focus: 65 },
];

const recentSessions = [
  {
    date: "Apr 23",
    course: "CS 110",
    topic: "Research Methodology Critique",
    avgEngagement: 87,
    students: 16,
  },
  {
    date: "Apr 22",
    course: "CS 120",
    topic: "Lateral Thinking Workshop",
    avgEngagement: 92,
    students: 18,
  },
  {
    date: "Apr 21",
    course: "CS 130",
    topic: "Visual Rhetoric Analysis",
    avgEngagement: 78,
    students: 15,
  },
  {
    date: "Apr 20",
    course: "CS 110",
    topic: "Cognitive Bias Deep-Dive",
    avgEngagement: 85,
    students: 16,
  },
];

export default function DashboardPage() {
  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Analytics</h1>
        <p className="mt-1 text-muted">
          Engagement metrics and learning analytics across all sessions
        </p>
      </div>

      {/* Engagement metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {engagementMetrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-2xl border border-border bg-white p-5 space-y-3"
          >
            <div className="flex items-center justify-between">
              <metric.icon className="h-5 w-5 text-muted" />
              <span
                className={cn(
                  "text-xs font-medium",
                  metric.positive ? "text-success" : "text-danger"
                )}
              >
                {metric.change}
              </span>
            </div>
            <div>
              <p className="text-2xl font-semibold">{metric.value}</p>
              <p className="text-xs text-muted">{metric.unit}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Student engagement table */}
      <div>
        <h2 className="text-lg font-semibold mb-4">
          Student Engagement (Last 4 Sessions)
        </h2>
        <div className="rounded-2xl border border-border bg-white overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-surface/50">
                  <th className="text-left text-xs font-medium text-muted px-5 py-3">
                    Student
                  </th>
                  <th className="text-left text-xs font-medium text-muted px-5 py-3">
                    Talk Time
                  </th>
                  <th className="text-left text-xs font-medium text-muted px-5 py-3">
                    Hand Raises
                  </th>
                  <th className="text-left text-xs font-medium text-muted px-5 py-3">
                    Chat
                  </th>
                  <th className="text-left text-xs font-medium text-muted px-5 py-3">
                    Focus
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {studentEngagement.map((student) => (
                  <tr
                    key={student.name}
                    className="hover:bg-surface/30 transition-colors"
                  >
                    <td className="px-5 py-3 text-sm font-medium">
                      {student.name}
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-2 bg-surface rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${student.talkTime}%` }}
                            transition={{ duration: 0.5 }}
                            className={cn(
                              "h-full rounded-full",
                              student.talkTime < 30
                                ? "bg-talk-low"
                                : student.talkTime > 75
                                ? "bg-talk-high"
                                : "bg-talk-mid"
                            )}
                          />
                        </div>
                        <span className="text-xs text-muted">
                          {student.talkTime}%
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-sm text-muted">
                      {student.handRaises}
                    </td>
                    <td className="px-5 py-3 text-sm text-muted">
                      {student.chats}
                    </td>
                    <td className="px-5 py-3">
                      <span
                        className={cn(
                          "text-sm font-medium",
                          student.focus >= 90
                            ? "text-success"
                            : student.focus >= 75
                            ? "text-warning"
                            : "text-danger"
                        )}
                      >
                        {student.focus}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Recent sessions */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Recent Sessions</h2>
        <div className="rounded-2xl border border-border bg-white divide-y divide-border">
          {recentSessions.map((session) => (
            <div
              key={session.date + session.course}
              className="flex items-center gap-4 p-4 hover:bg-surface/30 transition-colors"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary text-xs font-semibold">
                {session.date.split(" ")[1]}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm truncate">{session.topic}</p>
                <p className="text-xs text-muted">{session.course}</p>
              </div>
              <div className="flex items-center gap-4 shrink-0">
                <div className="flex items-center gap-1 text-xs text-muted">
                  <Users className="h-3.5 w-3.5" />
                  {session.students}
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-16 h-2 bg-surface rounded-full overflow-hidden">
                    <div
                      className={cn(
                        "h-full rounded-full",
                        session.avgEngagement >= 85
                          ? "bg-success"
                          : session.avgEngagement >= 70
                          ? "bg-warning"
                          : "bg-danger"
                      )}
                      style={{ width: `${session.avgEngagement}%` }}
                    />
                  </div>
                  <span className="text-xs font-medium">
                    {session.avgEngagement}%
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
