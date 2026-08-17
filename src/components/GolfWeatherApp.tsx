"use client";

import { useEffect, useMemo, useState } from "react";
import { GOLF_COURSES } from "@/lib/golfCourses";
import {
  DaytimeForecast,
  ForecastRangeError,
  fetchDaytimeForecast,
  formatJapaneseDate,
  maxForecastDate,
  todayDate,
} from "@/lib/weather";
import ForecastSummary from "./ForecastSummary";
import ForecastTimeline from "./ForecastTimeline";

const OUT_OF_RANGE_MESSAGE = "天気予報は本日から先の16日間のみ確認できます。日付を選び直してください。";
const GENERIC_ERROR_MESSAGE = "天気予報の取得に失敗しました。時間をおいて再度お試しください。";

export default function GolfWeatherApp() {
  const minDate = todayDate();
  const maxDate = maxForecastDate();

  const [courseId, setCourseId] = useState(GOLF_COURSES[0].id);
  const [date, setDate] = useState(minDate);
  const [forecast, setForecast] = useState<DaytimeForecast | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [errorMessage, setErrorMessage] = useState("");

  const course = useMemo(
    () => GOLF_COURSES.find((c) => c.id === courseId) ?? GOLF_COURSES[0],
    [courseId]
  );

  const isOutOfRange = date < minDate || date > maxDate;

  useEffect(() => {
    if (isOutOfRange) return;

    let cancelled = false;
    const load = async () => {
      setStatus("loading");
      try {
        const result = await fetchDaytimeForecast(course.lat, course.lon, date);
        if (cancelled) return;
        setForecast(result);
        setStatus("ready");
      } catch (error) {
        if (cancelled) return;
        setForecast(null);
        setErrorMessage(
          error instanceof ForecastRangeError ? error.message : GENERIC_ERROR_MESSAGE
        );
        setStatus("error");
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [course, date, isOutOfRange]);

  return (
    <div className="w-full space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="course-select"
            className="text-xs font-medium tracking-[0.2em] text-white/50 uppercase"
          >
            ゴルフ場を選択
          </label>
          <select
            id="course-select"
            value={courseId}
            onChange={(event) => setCourseId(event.target.value)}
            className="w-full appearance-none rounded-2xl border border-white/10 bg-white/[0.06] px-5 py-3.5 text-base text-white outline-none backdrop-blur-xl transition-colors [color-scheme:dark] hover:border-white/25 focus:border-emerald-300/60"
          >
            {GOLF_COURSES.map((c) => (
              <option key={c.id} value={c.id} className="bg-slate-900 text-white">
                {c.name}（{c.prefecture}）
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="date-input"
            className="text-xs font-medium tracking-[0.2em] text-white/50 uppercase"
          >
            日付を選択
          </label>
          <input
            id="date-input"
            type="date"
            value={date}
            min={minDate}
            max={maxDate}
            onChange={(event) => setDate(event.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-white/[0.06] px-5 py-3.5 text-base text-white outline-none backdrop-blur-xl transition-colors [color-scheme:dark] hover:border-white/25 focus:border-emerald-300/60"
          />
        </div>
      </div>

      {isOutOfRange && (
        <div className="rounded-3xl border border-rose-400/20 bg-rose-500/[0.06] p-6 text-center text-sm text-rose-200 backdrop-blur-xl">
          {OUT_OF_RANGE_MESSAGE}
        </div>
      )}

      {!isOutOfRange && status === "loading" && (
        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-10 text-center text-sm text-white/50 backdrop-blur-xl">
          天気予報を取得しています…
        </div>
      )}

      {!isOutOfRange && status === "error" && (
        <div className="rounded-3xl border border-rose-400/20 bg-rose-500/[0.06] p-6 text-center text-sm text-rose-200 backdrop-blur-xl">
          {errorMessage}
        </div>
      )}

      {!isOutOfRange && status === "ready" && forecast && (
        <>
          <ForecastSummary course={course} dateLabel={formatJapaneseDate(date)} forecast={forecast} />
          <div>
            <p className="mb-2 text-xs font-medium tracking-[0.2em] text-white/50 uppercase">
              日中の時間帯別予報
            </p>
            <ForecastTimeline slots={forecast.slots} />
          </div>
        </>
      )}

      <p className="text-center text-xs text-white/30">
        天気データ提供:{" "}
        <a
          href="https://open-meteo.com/"
          target="_blank"
          rel="noreferrer"
          className="underline decoration-white/20 underline-offset-2 hover:text-white/50"
        >
          Open-Meteo
        </a>
        （{course.prefecture}エリアの気象データに基づく参考値です）
      </p>
    </div>
  );
}
