import type { ForecastSlot } from "@/lib/weather";
import { describeWeatherCode } from "@/lib/weatherCodes";

export default function ForecastTimeline({ slots }: { slots: ForecastSlot[] }) {
  return (
    <div className="grid grid-cols-5 gap-2 sm:gap-3">
      {slots.map((slot) => {
        const weather = describeWeatherCode(slot.weatherCode);
        return (
          <div
            key={slot.time}
            className="flex flex-col items-center gap-1.5 rounded-2xl border border-white/10 bg-white/[0.04] px-1.5 py-4 text-center backdrop-blur-xl sm:px-3"
          >
            <span className="text-xs text-white/50">{slot.hour}:00</span>
            <span className="text-2xl sm:text-3xl">{weather.emoji}</span>
            <span className="text-sm font-semibold text-white sm:text-base">
              {Math.round(slot.temperature)}°
            </span>
            <span className="text-[10px] text-sky-300/80 sm:text-[11px]">
              ☔ {slot.precipitationProbability === null ? "—" : `${slot.precipitationProbability}%`}
            </span>
            <span className="text-[10px] text-white/40 sm:text-[11px]">
              🌬 {Math.round(slot.windSpeed)}km/h
            </span>
          </div>
        );
      })}
    </div>
  );
}
