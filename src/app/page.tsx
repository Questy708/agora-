import Link from "next/link";
import {
  Video,
  BookOpen,
  ClipboardCheck,
  BarChart3,
  TrendingUp,
  Users,
  Clock,
  Target,
} from "lucide-react";

const quickActions = [
  {
    href: "/classroom",
    label: "Enter Classroom",
    description: "Join the live seminar session",
    icon: Video,
    color: "bg-accent/10 text-accent",
  },
  {
    href: "/courses",
    label: "Course Builder",
    description: "Design and manage curricula",
    icon: BookOpen,
    color: "bg-info/10 text-info",
  },
  {
    href: "/assessments",
    label: "Assessments",
    description: "Review and grade student work",
    icon: ClipboardCheck,
    color: "bg-warning/10 text-warning",
  },
  {
    href: "/dashboard",
    label: "Analytics",
    description: "Engagement and learning metrics",
    icon: BarChart3,
    color: "bg-primary/10 text-primary",
  },
];

const stats = [
  { label: "Active Students", value: "156", icon: Users, trend: "+12%" },
  { label: "Classes This Week", value: "24", icon: Clock, trend: "+3" },
  { label: "Avg Engagement", value: "87%", icon: TrendingUp, trend: "+5%" },
  { label: "Outcomes Assessed", value: "342", icon: Target, trend: "+28" },
];

export default function HomePage() {
  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">
          Welcome to AGORA
        </h1>
        <p className="mt-1 text-muted">
          Your AI-native active learning platform
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-border bg-white p-5 space-y-3"
          >
            <div className="flex items-center justify-between">
              <stat.icon className="h-5 w-5 text-muted" />
              <span className="text-xs font-medium text-success">
                {stat.trend}
              </span>
            </div>
            <div>
              <p className="text-2xl font-semibold">{stat.value}</p>
              <p className="text-sm text-muted">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action) => (
            <Link
              key={action.href}
              href={action.href}
              className="group rounded-2xl border border-border bg-white p-5 space-y-3 hover:border-primary/30 hover:shadow-sm transition-all duration-200"
            >
              <div
                className={`inline-flex rounded-xl p-2.5 ${action.color}`}
              >
                <action.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="font-medium group-hover:text-primary transition-colors">
                  {action.label}
                </p>
                <p className="text-sm text-muted mt-0.5">
                  {action.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Upcoming Classes */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Upcoming Classes</h2>
        <div className="rounded-2xl border border-border bg-white divide-y divide-border">
          {[
            {
              time: "10:00 AM",
              course: "CS 110",
              title: "Research Methodology Critique",
              students: 16,
            },
            {
              time: "2:00 PM",
              course: "CS 120",
              title: "Lateral Thinking Workshop",
              students: 18,
            },
            {
              time: "4:00 PM",
              course: "CS 130",
              title: "Visual Rhetoric Analysis",
              students: 15,
            },
          ].map((cls) => (
            <Link
              key={cls.time}
              href="/classroom"
              className="flex items-center gap-4 p-4 hover:bg-surface/50 transition-colors"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-semibold text-sm">
                {cls.time.split(" ")[0]}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{cls.title}</p>
                <p className="text-sm text-muted">{cls.course}</p>
              </div>
              <div className="flex items-center gap-1 text-sm text-muted">
                <Users className="h-4 w-4" />
                {cls.students}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
