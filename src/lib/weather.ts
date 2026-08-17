/** Hours (24h, local time) that make up the "daytime" window shown for a round of golf. */
export const DAYTIME_HOURS = [6, 9, 12, 15, 18];

export type ForecastSlot = {
  time: string;
  hour: number;
  temperature: number;
  precipitationProbability: number;
  windSpeed: number;
  weatherCode: number;
};

export type DaytimeForecast = {
  slots: ForecastSlot[];
  maxTemperature: number;
  minTemperature: number;
  maxPrecipitationProbability: number;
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

export async function fetchDaytimeForecast(
  lat: number,
  lon: number,
  dateISO: string
): Promise<DaytimeForecast> {
  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lon),
    hourly: "temperature_2m,precipitation_probability,weather_code,wind_speed_10m",
    timezone: "Asia/Tokyo",
    start_date: dateISO,
    end_date: dateISO,
  });

  const res = await fetch(`https://api.open-meteo.com/v1/forecast?${params.toString()}`);
  if (!res.ok) {
    if (res.status === 400) {
      throw new ForecastRangeError("この日付の天気予報は取得できません。");
    }
    throw new Error("天気予報の取得に失敗しました。");
  }

  const data = await res.json();
  const hourly = data.hourly as {
    time: string[];
    temperature_2m: number[];
    precipitation_probability: number[];
    weather_code: number[];
    wind_speed_10m: number[];
  };

  const slots: ForecastSlot[] = DAYTIME_HOURS.map((hour) => {
    const index = hourly.time.findIndex((t) => t.endsWith(`T${String(hour).padStart(2, "0")}:00`));
    if (index === -1) {
      throw new Error("天気予報データの形式が想定と異なります。");
    }
    return {
      time: hourly.time[index],
      hour,
      temperature: hourly.temperature_2m[index],
      precipitationProbability: hourly.precipitation_probability[index],
      windSpeed: hourly.wind_speed_10m[index],
      weatherCode: hourly.weather_code[index],
    };
  });

  const temperatures = slots.map((s) => s.temperature);
  const precipitationProbabilities = slots.map((s) => s.precipitationProbability);
  const codeFrequency = new Map<number, number>();
  for (const slot of slots) {
    codeFrequency.set(slot.weatherCode, (codeFrequency.get(slot.weatherCode) ?? 0) + 1);
  }
  const representativeWeatherCode = [...codeFrequency.entries()].sort((a, b) => b[1] - a[1])[0][0];

  return {
    slots,
    maxTemperature: Math.max(...temperatures),
    minTemperature: Math.min(...temperatures),
    maxPrecipitationProbability: Math.max(...precipitationProbabilities),
    representativeWeatherCode,
  };
}
