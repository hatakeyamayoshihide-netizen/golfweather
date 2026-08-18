import type { WeatherSourceId } from "./weatherSources";

/** Hours (24h, local time) that make up the "daytime" window shown for a round of golf. */
export const DAYTIME_HOURS = [6, 9, 12, 15, 18];

export type ForecastSlot = {
  time: string;
  hour: number;
  temperature: number;
  /** Not every model provides a precipitation probability product (e.g. JMA). */
  precipitationProbability: number | null;
  windSpeed: number;
  weatherCode: number;
};

export type DaytimeForecast = {
  slots: ForecastSlot[];
  maxTemperature: number;
  minTemperature: number;
  maxPrecipitationProbability: number | null;
  representativeWeatherCode: number;
};

export class ForecastRangeError extends Error {}

const FORECAST_DAYS = 16;

/** Furthest date (inclusive) that Open-Meteo's forecast endpoint can serve, in `Asia/Tokyo`. */
export function maxForecastDate(): string {
  const today = new Date();
  today.setDate(today.getDate() + (FORECAST_DAYS - 1));
  return toISODate(today);
}

export function todayDate(): string {
  return toISODate(new Date());
}

export function formatJapaneseDate(dateISO: string): string {
  const date = new Date(`${dateISO}T00:00:00`);
  return new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "short",
  }).format(date);
}

function toISODate(date: Date) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

type HourlyResponse = Record<string, string[] | number[] | (number | null)[]>;

/** Open-Meteo only suffixes hourly field names with `_<model>` when more than one model is requested. */
function hourlyField(hourly: HourlyResponse, base: string, sourceId: WeatherSourceId, multiSource: boolean) {
  const key = multiSource ? `${base}_${sourceId}` : base;
  return hourly[key] as (number | null)[] | undefined;
}

export async function fetchDaytimeForecast(
  lat: number,
  lon: number,
  dateISO: string,
  sourceIds: WeatherSourceId[]
): Promise<Record<WeatherSourceId, DaytimeForecast>> {
  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lon),
    hourly: "temperature_2m,precipitation_probability,weather_code,wind_speed_10m",
    timezone: "Asia/Tokyo",
    start_date: dateISO,
    end_date: dateISO,
    models: sourceIds.join(","),
  });

  const res = await fetch(`https://api.open-meteo.com/v1/forecast?${params.toString()}`);
  if (!res.ok) {
    if (res.status === 400) {
      throw new ForecastRangeError("この日付の天気予報は取得できません。");
    }
    throw new Error("天気予報の取得に失敗しました。");
  }

  const data = await res.json();
  const hourly = data.hourly as HourlyResponse;
  const time = hourly.time as string[];
  const multiSource = sourceIds.length > 1;

  const result = {} as Record<WeatherSourceId, DaytimeForecast>;

  for (const sourceId of sourceIds) {
    const temperatures = hourlyField(hourly, "temperature_2m", sourceId, multiSource);
    const precipitations = hourlyField(hourly, "precipitation_probability", sourceId, multiSource);
    const windSpeeds = hourlyField(hourly, "wind_speed_10m", sourceId, multiSource);
    const weatherCodes = hourlyField(hourly, "weather_code", sourceId, multiSource);

    if (!temperatures || !windSpeeds || !weatherCodes) {
      throw new Error("天気予報データの形式が想定と異なります。");
    }

    const slots: ForecastSlot[] = DAYTIME_HOURS.map((hour) => {
      const index = time.findIndex((t) => t.endsWith(`T${String(hour).padStart(2, "0")}:00`));
      if (index === -1) {
        throw new Error("天気予報データの形式が想定と異なります。");
      }
      return {
        time: time[index],
        hour,
        temperature: temperatures[index] as number,
        precipitationProbability: (precipitations?.[index] ?? null) as number | null,
        windSpeed: windSpeeds[index] as number,
        weatherCode: weatherCodes[index] as number,
      };
    });

    const temps = slots.map((s) => s.temperature);
    const precipValues = slots
      .map((s) => s.precipitationProbability)
      .filter((v): v is number => v !== null);

    const codeFrequency = new Map<number, number>();
    for (const slot of slots) {
      codeFrequency.set(slot.weatherCode, (codeFrequency.get(slot.weatherCode) ?? 0) + 1);
    }
    const representativeWeatherCode = [...codeFrequency.entries()].sort((a, b) => b[1] - a[1])[0][0];

    result[sourceId] = {
      slots,
      maxTemperature: Math.max(...temps),
      minTemperature: Math.min(...temps),
      maxPrecipitationProbability: precipValues.length > 0 ? Math.max(...precipValues) : null,
      representativeWeatherCode,
    };
  }

  return result;
}
