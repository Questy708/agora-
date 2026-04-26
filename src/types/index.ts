export interface User {
  id: string;
  name: string;
  avatar: string;
  role: "student" | "instructor" | "admin";
  initials: string;
}

export interface Participant extends User {
  isMuted: boolean;
  isSpeaking: boolean;
  handRaised: boolean;
  talkTimeSeconds: number;
  talkTimeLevel: "low" | "mid" | "high";
  isFocused: boolean;
  reaction?: ReactionType | null;
}

export type ReactionType =
  | "smile"
  | "frown"
  | "laugh"
  | "agree"
  | "disagree"
  | "confused";

export interface ChatMessage {
  id: string;
  userId: string;
  userName: string;
  content: string;
  timestamp: Date;
  isFeatured: boolean;
  isTagged: boolean;
}

export interface PollOption {
  id: string;
  text: string;
  votes: number;
  voterIds: string[];
}

export interface Poll {
  id: string;
  question: string;
  type: "multiple-choice" | "open-ended" | "yes-no";
  options: PollOption[];
  isActive: boolean;
  isGradable: boolean;
  totalParticipants: number;
}

export interface BreakoutGroup {
  id: string;
  name: string;
  participants: Participant[];
  talkTimeAvg: "good" | "quiet" | "average" | "silent";
  talkTimeDist: "balanced" | "uneven" | "imbalanced";
  workbookProgress: number;
}

export interface TimelineStep {
  id: string;
  title: string;
  type: "discussion" | "poll" | "breakout" | "lecture" | "activity" | "review";
  durationMinutes: number;
  elapsedMinutes: number;
  status: "upcoming" | "active" | "completed" | "overtime";
  instructorNotes?: string;
}

export interface LessonPlan {
  id: string;
  title: string;
  courseTitle: string;
  lessonNumber: number;
  totalDurationMinutes: number;
  steps: TimelineStep[];
}

export interface LearningOutcome {
  id: string;
  code: string;
  name: string;
  description: string;
  competency: "critical-thinking" | "creative-thinking" | "effective-communication" | "effective-interaction";
  score?: number;
  assessmentCount: number;
}

export interface Course {
  id: string;
  title: string;
  code: string;
  description: string;
  instructor: string;
  semester: string;
  learningOutcomes: LearningOutcome[];
  lessonPlans: LessonPlan[];
}

export interface Assessment {
  id: string;
  studentId: string;
  learningOutcomeId: string;
  score: number;
  maxScore: number;
  comment: string;
  context: string;
  contextType: "spoken" | "written" | "video" | "code" | "chat" | "poll";
  timestamp: Date;
  courseId: string;
}
