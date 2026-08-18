import type { DaytimeForecast } from "@/lib/weather";
import type { WeatherSource } from "@/lib/weatherSources";
import { describeWeatherCode } from "@/lib/weatherCodes";
import ForecastTimeline from "./ForecastTimeline";

type SourceForecastCardProps = {
  source: WeatherSource;
  forecast: DaytimeForecast;
};

export default function SourceForecastCard({ source, forecast }: SourceForecastCardProps) {
  const weather = describeWeatherCode(forecast.representativeWeatherCode);

  return (
    <div className="rounded-3xl border border-white/15 bg-white/10 p-6 shadow-[0_0_40px_-15px_rgba(16,185,129,0.55)] backdrop-blur-xl sm:p-8">
      <span className="inline-flex items-center rounded-full border border-emerald-300/30 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-200">
        {source.label}
      </span>

      <div className="mt-5 flex items-center gap-5">
        <span className="text-5xl leading-none sm:text-6xl">{weather.emoji}</span>
        <div>
          <p className="text-lg font-medium text-white sm:text-xl">{weather.label}</p>
          <p className="mt-1 text-sm text-white/60">
            気温 {Math.round(forecast.minTemperature)}° 〜 {Math.round(forecast.maxTemperature)}°
          </p>
          <p className="mt-0.5 text-sm text-white/60">
            降水確率{" "}
            {forecast.maxPrecipitationProbability === null
              ? "データなし"
              : `最大${forecast.maxPrecipitationProbability}%`}
          </p>
        </div>
      </div>

      <div className="mt-6">
        <ForecastTimeline slots={forecast.slots} />
      </div>
    </div>
  );
}
