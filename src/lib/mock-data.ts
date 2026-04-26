import type {
  Participant,
  ChatMessage,
  Poll,
  BreakoutGroup,
  LessonPlan,
  LearningOutcome,
  Course,
} from "@/types";

const AVATARS = [
  "AK", "BL", "CM", "DN", "EO", "FP", "GQ", "HR", "IS", "JT",
  "KU", "LV", "MW", "NX", "OY", "PZ", "QA", "RB", "SC", "TD",
];

const NAMES = [
  "Aisha Khan", "Ben Liu", "Clara Martinez", "David Nakamura",
  "Elena Osei", "Felix Park", "Grace Quinn", "Hassan Rahim",
  "Isabella Santos", "James Thornton", "Keiko Ueda", "Leo Volkov",
  "Maya Washington", "Nils Xavier", "Olivia Yamamoto", "Pablo Zapata",
  "Quinn Adeyemi", "Rosa Bergstrom", "Samuel Chen", "Tanya Dimitrova",
];

export const mockParticipants: Participant[] = NAMES.slice(0, 16).map(
  (name, i) => ({
    id: `p-${i}`,
    name,
    avatar: `/avatars/${i}.jpg`,
    role: i === 0 ? "instructor" : "student",
    initials: AVATARS[i],
    isMuted: i !== 0 && Math.random() > 0.3,
    isSpeaking: i === 3,
    handRaised: i === 5 || i === 9,
    talkTimeSeconds: Math.floor(Math.random() * 300),
    talkTimeLevel: i === 7 || i === 12 ? "low" : i === 3 ? "high" : "mid",
    isFocused: Math.random() > 0.15,
    reaction: null,
  })
);

export const mockChatMessages: ChatMessage[] = [
  {
    id: "c-1",
    userId: "p-3",
    userName: "David Nakamura",
    content: "I think the key distinction here is between correlation and causation in the study design.",
    timestamp: new Date(Date.now() - 180000),
    isFeatured: false,
    isTagged: false,
  },
  {
    id: "c-2",
    userId: "p-5",
    userName: "Felix Park",
    content: "Building on David's point - the sample size also raises questions about external validity.",
    timestamp: new Date(Date.now() - 120000),
    isFeatured: true,
    isTagged: true,
  },
  {
    id: "c-3",
    userId: "p-8",
    userName: "Isabella Santos",
    content: "Could we apply Bayesian analysis here instead? The prior distribution matters.",
    timestamp: new Date(Date.now() - 60000),
    isFeatured: false,
    isTagged: false,
  },
  {
    id: "c-4",
    userId: "p-2",
    userName: "Clara Martinez",
    content: "The methodology section mentions a control group but doesn't specify selection criteria.",
    timestamp: new Date(Date.now() - 30000),
    isFeatured: false,
    isTagged: false,
  },
  {
    id: "c-5",
    userId: "p-11",
    userName: "Leo Volkov",
    content: "I found a similar study from 2023 that addresses this exact limitation. Sharing the link in resources.",
    timestamp: new Date(Date.now() - 10000),
    isFeatured: false,
    isTagged: false,
  },
];

export const mockPoll: Poll = {
  id: "poll-1",
  question:
    "Which research methodology would be most appropriate for studying the impact of remote learning on student engagement?",
  type: "multiple-choice",
  options: [
    { id: "o-1", text: "Randomized controlled trial", votes: 4, voterIds: [] },
    { id: "o-2", text: "Longitudinal cohort study", votes: 7, voterIds: [] },
    { id: "o-3", text: "Mixed-methods approach", votes: 3, voterIds: [] },
    { id: "o-4", text: "Quasi-experimental design", votes: 2, voterIds: [] },
  ],
  isActive: false,
  isGradable: true,
  totalParticipants: 16,
};

export const mockBreakoutGroups: BreakoutGroup[] = [
  {
    id: "bg-1",
    name: "Group 1",
    participants: mockParticipants.slice(1, 5),
    talkTimeAvg: "good",
    talkTimeDist: "balanced",
    workbookProgress: 75,
  },
  {
    id: "bg-2",
    name: "Group 2",
    participants: mockParticipants.slice(5, 9),
    talkTimeAvg: "average",
    talkTimeDist: "uneven",
    workbookProgress: 50,
  },
  {
    id: "bg-3",
    name: "Group 3",
    participants: mockParticipants.slice(9, 13),
    talkTimeAvg: "quiet",
    talkTimeDist: "balanced",
    workbookProgress: 30,
  },
  {
    id: "bg-4",
    name: "Group 4",
    participants: mockParticipants.slice(13, 16),
    talkTimeAvg: "good",
    talkTimeDist: "balanced",
    workbookProgress: 90,
  },
];

export const mockLessonPlan: LessonPlan = {
  id: "lp-1",
  title: "Research Methodology Critique",
  courseTitle: "CS 110: Critical Thinking in the Digital Age",
  lessonNumber: 12,
  totalDurationMinutes: 90,
  steps: [
    {
      id: "s-1",
      title: "Opening Discussion",
      type: "discussion",
      durationMinutes: 10,
      elapsedMinutes: 10,
      status: "completed",
    },
    {
      id: "s-2",
      title: "Poll: Methodology Selection",
      type: "poll",
      durationMinutes: 5,
      elapsedMinutes: 5,
      status: "completed",
    },
    {
      id: "s-3",
      title: "Case Study Analysis",
      type: "activity",
      durationMinutes: 15,
      elapsedMinutes: 12,
      status: "active",
      instructorNotes:
        "Focus on the 2024 Stanford study. Ask students to identify at least 3 methodological flaws.",
    },
    {
      id: "s-4",
      title: "Breakout: Design Your Study",
      type: "breakout",
      durationMinutes: 20,
      elapsedMinutes: 0,
      status: "upcoming",
      instructorNotes:
        "Groups should propose an alternative methodology for the Stanford study. Each group gets a different constraint.",
    },
    {
      id: "s-5",
      title: "Group Presentations & Critique",
      type: "review",
      durationMinutes: 25,
      elapsedMinutes: 0,
      status: "upcoming",
    },
    {
      id: "s-6",
      title: "Repoll & Synthesis",
      type: "poll",
      durationMinutes: 5,
      elapsedMinutes: 0,
      status: "upcoming",
    },
    {
      id: "s-7",
      title: "Closing Reflection",
      type: "discussion",
      durationMinutes: 10,
      elapsedMinutes: 0,
      status: "upcoming",
    },
  ],
};

export const mockLearningOutcomes: LearningOutcome[] = [
  {
    id: "lo-1",
    code: "CT-01",
    name: "Evaluating Evidence",
    description: "Assess the quality, relevance, and sufficiency of evidence in support of a claim.",
    competency: "critical-thinking",
    score: 3.7,
    assessmentCount: 12,
  },
  {
    id: "lo-2",
    code: "CT-02",
    name: "Identifying Assumptions",
    description: "Recognize stated and unstated assumptions underlying an argument.",
    competency: "critical-thinking",
    score: 3.2,
    assessmentCount: 8,
  },
  {
    id: "lo-3",
    code: "CR-01",
    name: "Generating Alternatives",
    description: "Produce multiple possible solutions or interpretations for a given problem.",
    competency: "creative-thinking",
    score: 4.1,
    assessmentCount: 6,
  },
  {
    id: "lo-4",
    code: "EC-01",
    name: "Structuring Arguments",
    description: "Organize ideas logically and present them with clear evidence and reasoning.",
    competency: "effective-communication",
    score: 3.5,
    assessmentCount: 10,
  },
  {
    id: "lo-5",
    code: "EI-01",
    name: "Collaborative Reasoning",
    description: "Build on others' ideas constructively and integrate diverse perspectives.",
    competency: "effective-interaction",
    score: 3.9,
    assessmentCount: 14,
  },
];

export const mockCourses: Course[] = [
  {
    id: "course-1",
    title: "Critical Thinking in the Digital Age",
    code: "CS 110",
    description: "Develop fundamental critical thinking skills through analysis of digital-era challenges.",
    instructor: "Prof. Aisha Khan",
    semester: "Spring 2026",
    learningOutcomes: mockLearningOutcomes.slice(0, 2),
    lessonPlans: [mockLessonPlan],
  },
  {
    id: "course-2",
    title: "Creative Problem Solving",
    code: "CS 120",
    description: "Explore creative approaches to complex, interdisciplinary problems.",
    instructor: "Prof. Hassan Rahim",
    semester: "Spring 2026",
    learningOutcomes: mockLearningOutcomes.slice(2, 4),
    lessonPlans: [],
  },
  {
    id: "course-3",
    title: "Multimodal Communication",
    code: "CS 130",
    description: "Master effective communication across written, verbal, and visual modalities.",
    instructor: "Prof. Maya Washington",
    semester: "Spring 2026",
    learningOutcomes: mockLearningOutcomes.slice(3, 5),
    lessonPlans: [],
  },
];
