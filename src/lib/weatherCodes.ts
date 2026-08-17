/** WMO weather interpretation codes used by Open-Meteo. */
export const WEATHER_CODES: Record<number, { label: string; emoji: string }> = {
  0: { label: "快晴", emoji: "☀️" },
  1: { label: "晴れ", emoji: "🌤️" },
  2: { label: "晴れ時々曇り", emoji: "⛅" },
  3: { label: "曇り", emoji: "☁️" },
  45: { label: "霧", emoji: "🌫️" },
  48: { label: "霧氷", emoji: "🌫️" },
  51: { label: "小雨", emoji: "🌦️" },
  53: { label: "霧雨", emoji: "🌦️" },
  55: { label: "強い霧雨", emoji: "🌧️" },
  56: { label: "着氷性の霧雨", emoji: "🌧️" },
  57: { label: "強い着氷性の霧雨", emoji: "🌧️" },
  61: { label: "小雨", emoji: "🌦️" },
  63: { label: "雨", emoji: "🌧️" },
  65: { label: "強い雨", emoji: "🌧️" },
  66: { label: "着氷性の雨", emoji: "🌧️" },
  67: { label: "強い着氷性の雨", emoji: "🌧️" },
  71: { label: "小雪", emoji: "🌨️" },
  73: { label: "雪", emoji: "❄️" },
  75: { label: "大雪", emoji: "❄️" },
  77: { label: "霧雪", emoji: "❄️" },
  80: { label: "にわか雨", emoji: "🌦️" },
  81: { label: "にわか雨", emoji: "🌧️" },
  82: { label: "激しいにわか雨", emoji: "⛈️" },
  85: { label: "にわか雪", emoji: "🌨️" },
  86: { label: "強いにわか雪", emoji: "❄️" },
  95: { label: "雷雨", emoji: "⛈️" },
  96: { label: "雷雨（ひょうを伴う）", emoji: "⛈️" },
  99: { label: "激しい雷雨（ひょうを伴う）", emoji: "⛈️" },
};

export function describeWeatherCode(code: number) {
  return WEATHER_CODES[code] ?? { label: "不明", emoji: "❔" };
}
