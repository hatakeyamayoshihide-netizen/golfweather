import type { GolfCourse } from "@/lib/golfCourses";
import type { DaytimeForecast } from "@/lib/weather";
import { describeWeatherCode } from "@/lib/weatherCodes";

type ForecastSummaryProps = {
  course: GolfCourse;
  dateLabel: string;
  forecast: DaytimeForecast;
};

export default function ForecastSummary({ course, dateLabel, forecast }: ForecastSummaryProps) {
  const weather = describeWeatherCode(forecast.representativeWeatherCode);

  return (
    <div className="rounded-3xl border border-white/15 bg-white/10 p-6 shadow-[0_0_40px_-15px_rgba(16,185,129,0.55)] backdrop-blur-xl sm:p-8">
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-medium tracking-[0.2em] text-white/50 uppercase">
          {course.prefecture}
        </span>
        <span className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-white/60">
          {dateLabel}
        </span>
      </div>

      <h2 className="mt-4 text-2xl font-semibold text-white sm:text-3xl">{course.name}</h2>

      <div className="mt-6 flex items-center gap-5">
        <span className="text-6xl leading-none">{weather.emoji}</span>
        <div>
          <p className="text-xl font-medium text-white">{weather.label}</p>
          <p className="mt-1 text-sm text-white/60">
            気温 {Math.round(forecast.minTemperature)}° 〜 {Math.round(forecast.maxTemperature)}°
          </p>
          <p className="mt-0.5 text-sm text-white/60">
            降水確率 最大{forecast.maxPrecipitationProbability}%
          </p>
        </div>
      </div>
    </div>
  );
}
