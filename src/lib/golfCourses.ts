export type GolfCourse = {
  id: string;
  name: string;
  prefecture: string;
  /** Representative coordinates for the course's area (used for weather lookup). */
  lat: number;
  lon: number;
};

export const GOLF_COURSES: GolfCourse[] = [
  { id: "sapporo-kokusai", name: "札幌国際カントリークラブ", prefecture: "北海道", lat: 43.0621, lon: 141.3544 },
  { id: "otaru-cc", name: "小樽カントリー倶楽部", prefecture: "北海道", lat: 43.1907, lon: 141.0059 },
  { id: "nasu-kokusai-cc", name: "那須国際カントリークラブ", prefecture: "栃木県", lat: 37.0, lon: 140.0167 },
  { id: "ishioka-gc", name: "石岡ゴルフ倶楽部", prefecture: "茨城県", lat: 36.1889, lon: 140.2864 },
  { id: "otone-cc", name: "大利根カントリークラブ", prefecture: "埼玉県", lat: 36.1355, lon: 139.6013 },
  { id: "kasumigaseki-cc", name: "霞ヶ関カンツリー倶楽部", prefecture: "埼玉県", lat: 35.9251, lon: 139.4858 },
  { id: "chiba-cc", name: "千葉カントリー倶楽部", prefecture: "千葉県", lat: 35.9481, lon: 139.8756 },
  { id: "tokyo-yomiuri-cc", name: "東京よみうりカントリークラブ", prefecture: "東京都", lat: 35.6383, lon: 139.5031 },
  { id: "karuizawa-72", name: "軽井沢72ゴルフ", prefecture: "長野県", lat: 36.3487, lon: 138.6329 },
  { id: "kawana-hotel-gc", name: "川奈ホテルゴルフコース", prefecture: "静岡県", lat: 34.9698, lon: 139.1147 },
  { id: "taiheiyo-gotemba", name: "太平洋クラブ御殿場コース", prefecture: "静岡県", lat: 35.3061, lon: 138.935 },
  { id: "nagoya-gc-wago", name: "名古屋ゴルフ倶楽部和合コース", prefecture: "愛知県", lat: 35.1815, lon: 136.9066 },
  { id: "hirono-gc", name: "廣野ゴルフ倶楽部", prefecture: "兵庫県", lat: 34.8016, lon: 134.9906 },
  { id: "rokko-kokusai-gc", name: "六甲国際ゴルフ倶楽部", prefecture: "兵庫県", lat: 34.77, lon: 135.23 },
  { id: "hiroshima-cc", name: "広島カントリー倶楽部", prefecture: "広島県", lat: 34.3853, lon: 132.4553 },
  { id: "fukuoka-raizan-gc", name: "福岡雷山ゴルフ倶楽部", prefecture: "福岡県", lat: 33.5622, lon: 130.1969 },
  { id: "miyazaki-cc", name: "宮崎カントリークラブ", prefecture: "宮崎県", lat: 31.9111, lon: 131.4239 },
  { id: "naha-gc", name: "那覇ゴルフ倶楽部", prefecture: "沖縄県", lat: 26.2124, lon: 127.6809 },
  { id: "okinawa-cc", name: "沖縄カントリークラブ", prefecture: "沖縄県", lat: 26.3344, lon: 127.8056 },
];
