import type { GolfCourse } from "@/lib/golfCourses";

type CourseHeaderProps = {
  course: GolfCourse;
  dateLabel: string;
};

export default function ForecastSummary({ course, dateLabel }: CourseHeaderProps) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl sm:p-7">
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-medium tracking-[0.2em] text-white/50 uppercase">
          {course.prefecture}
        </span>
        <span className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-white/60">
          {dateLabel}
        </span>
      </div>

      <h2 className="mt-3 text-2xl font-semibold text-white sm:text-3xl">{course.name}</h2>
    </div>
  );
}
