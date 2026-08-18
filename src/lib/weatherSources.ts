/** Weather models offered by Open-Meteo, presented to users as distinct "information sources". */
export type WeatherSourceId = "best_match" | "jma_seamless" | "ecmwf_ifs025" | "gfs_seamless";

export type WeatherSource = {
  id: WeatherSourceId;
  label: string;
  shortLabel: string;
  description: string;
};

export const WEATHER_SOURCES: WeatherSource[] = [
  {
    id: "best_match",
    label: "Open-Meteo（統合）",
    shortLabel: "統合",
    description: "地域ごとに最も精度が高いとされるモデルを自動選択",
  },
  {
    id: "jma_seamless",
    label: "気象庁（JMA）",
    shortLabel: "気象庁",
    description: "日本の気象庁モデル",
  },
  {
    id: "ecmwf_ifs025",
    label: "ECMWF（欧州）",
    shortLabel: "ECMWF",
    description: "欧州中期予報センターモデル",
  },
  {
    id: "gfs_seamless",
    label: "GFS（米国）",
    shortLabel: "GFS",
    description: "米国海洋大気庁モデル",
  },
];

export const DEFAULT_SOURCE_IDS: WeatherSourceId[] = ["best_match"];
