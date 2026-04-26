import Link from "next/link";
import { mockCourses } from "@/lib/mock-data";
import {
  BookOpen,
  Users,
  Target,
  Calendar,
  ChevronRight,
} from "lucide-react";

const competencyColors = {
  "critical-thinking": "bg-info/10 text-info",
  "creative-thinking": "bg-accent/10 text-accent",
  "effective-communication": "bg-warning/10 text-warning",
  "effective-interaction": "bg-primary/10 text-primary",
};

const competencyLabels = {
  "critical-thinking": "Critical Thinking",
  "creative-thinking": "Creative Thinking",
  "effective-communication": "Effective Communication",
  "effective-interaction": "Effective Interaction",
};

export default function CoursesPage() {
  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Courses</h1>
          <p className="mt-1 text-muted">
            Design, manage, and review your curriculum
          </p>
        </div>
        <button className="px-4 py-2.5 rounded-xl bg-primary text-white text-sm font-medium hover:bg-primary-light transition-colors">
          + New Course
        </button>
      </div>

      {/* Course list */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {mockCourses.map((course) => (
          <div
            key={course.id}
            className="rounded-2xl border border-border bg-white overflow-hidden hover:shadow-sm hover:border-primary/20 transition-all group"
          >
            {/* Course header */}
            <div className="p-5 pb-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-medium text-muted tracking-wider">
                    {course.code}
                  </p>
                  <h3 className="text-lg font-semibold mt-0.5 group-hover:text-primary transition-colors">
                    {course.title}
                  </h3>
                </div>
                <ChevronRight className="h-5 w-5 text-muted group-hover:text-primary transition-colors" />
              </div>
              <p className="text-sm text-muted mt-2 line-clamp-2">
                {course.description}
              </p>
            </div>

            {/* Info bar */}
            <div className="flex items-center gap-4 px-5 py-3 border-t border-border text-xs text-muted">
              <div className="flex items-center gap-1">
                <Users className="h-3.5 w-3.5" />
                {course.instructor}
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {course.semester}
              </div>
              <div className="flex items-center gap-1">
                <BookOpen className="h-3.5 w-3.5" />
                {course.lessonPlans.length} lessons
              </div>
            </div>

            {/* Learning outcomes */}
            <div className="px-5 py-3 border-t border-border bg-surface/50">
              <p className="text-xs font-medium text-muted mb-2">
                Learning Outcomes
              </p>
              <div className="flex flex-wrap gap-2">
                {course.learningOutcomes.map((lo) => (
                  <div
                    key={lo.id}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium ${
                      competencyColors[lo.competency]
                    }`}
                  >
                    <Target className="h-3 w-3" />
                    {lo.code}: {lo.name}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Competencies overview */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Core Competencies</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {(
            Object.entries(competencyLabels) as [
              keyof typeof competencyLabels,
              string
            ][]
          ).map(([key, label]) => (
            <div
              key={key}
              className={`rounded-2xl p-5 ${competencyColors[key]}`}
            >
              <p className="font-semibold text-sm">{label}</p>
              <p className="text-xs mt-1 opacity-70">
                Assessed across all courses and semesters
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
