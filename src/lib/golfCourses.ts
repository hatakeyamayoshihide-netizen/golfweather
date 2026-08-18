export type GolfCourse = {
  id: string;
  name: string;
  prefecture: string;
  /** Representative coordinates for the course's area (used for weather lookup). */
  lat: number;
  lon: number;
};

/** Kanto-region golf courses only (茨城・栃木・群馬・埼玉・千葉・東京・神奈川). */
export const GOLF_COURSES: GolfCourse[] = [
  { id: "ishioka-gc", name: "石岡ゴルフ倶楽部", prefecture: "茨城県", lat: 36.1889, lon: 140.2864 },
  { id: "toride-kokusai-gc", name: "取手国際ゴルフ倶楽部", prefecture: "茨城県", lat: 35.9167, lon: 140.05 },
  { id: "nasu-kokusai-cc", name: "那須国際カントリークラブ", prefecture: "栃木県", lat: 37.0, lon: 140.0167 },
  { id: "nikko-cc", name: "日光カンツリー倶楽部", prefecture: "栃木県", lat: 36.75, lon: 139.6167 },
  { id: "maebashi-cc", name: "前橋カントリー倶楽部", prefecture: "群馬県", lat: 36.39, lon: 139.06 },
  { id: "manza-gc", name: "万座ゴルフ倶楽部", prefecture: "群馬県", lat: 36.5833, lon: 138.5667 },
  { id: "otone-cc", name: "大利根カントリークラブ", prefecture: "埼玉県", lat: 36.1355, lon: 139.6013 },
  { id: "kasumigaseki-cc", name: "霞ヶ関カンツリー倶楽部", prefecture: "埼玉県", lat: 35.9251, lon: 139.4858 },
  { id: "chiba-cc", name: "千葉カントリー倶楽部", prefecture: "千葉県", lat: 35.9481, lon: 139.8756 },
  { id: "taiheiyo-ichihara", name: "太平洋クラブ市原コース", prefecture: "千葉県", lat: 35.4667, lon: 140.1167 },
  { id: "tokyo-yomiuri-cc", name: "東京よみうりカントリークラブ", prefecture: "東京都", lat: 35.6383, lon: 139.5031 },
  { id: "wakasu-gl", name: "若洲ゴルフリンクス", prefecture: "東京都", lat: 35.6242, lon: 139.8478 },
  { id: "sagami-cc", name: "相模カンツリー倶楽部", prefecture: "神奈川県", lat: 35.4333, lon: 139.3667 },
  { id: "yokohama-cc", name: "横浜カントリークラブ", prefecture: "神奈川県", lat: 35.2833, lon: 139.6667 },
];
