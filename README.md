# ゴルフ場天気予報 (Golf Weather)

関東地方のゴルフ場をリストから選び、日付を指定すると、その日の日中帯（6/9/12/15/18時）の天気予報を表示するシンプルなアプリです。

## 機能

- 関東地方（茨城・栃木・群馬・埼玉・千葉・東京・神奈川）のゴルフ場を選択
- 日付を選択（本日から16日先まで）
- 情報ソースを複数選択して見比べ可能（Open-Meteo統合 / 気象庁(JMA) / ECMWF / GFS）
- 選んだ日の日中帯の天気予報（天気アイコン・気温・降水確率・風速）を時間帯別に表示
- 日本語UI

天気データは [Open-Meteo](https://open-meteo.com/)（無料・APIキー不要）から取得しています。複数の気象モデル（気象庁・ECMWF・GFSなど）をソースとして選べますが、いずれもゴルフ場が所在するエリアの気象データに基づく参考値です。なお気象庁(JMA)モデルは降水確率を提供しないため「データなし」と表示されます。

## 開発

```bash
npm install
npm run dev
```

[http://localhost:3000](http://localhost:3000) を開いて確認できます。

## ビルド

```bash
npm run build
npm run start
```

## ゴルフ場の追加・編集

[src/lib/golfCourses.ts](src/lib/golfCourses.ts) のリストに `{ id, name, prefecture, lat, lon }` を追加するだけです。

## 情報ソースの追加・編集

[src/lib/weatherSources.ts](src/lib/weatherSources.ts) で、Open-Meteo が対応する気象モデル（`models` パラメータの値）を追加・編集できます。

## Vercel へのデプロイ

このプロジェクトは追加設定なしで [Vercel](https://vercel.com) にデプロイできます。

1. このリポジトリを GitHub にプッシュする
2. [vercel.com/new](https://vercel.com/new) でリポジトリを選択してインポートする
3. フレームワークは自動的に Next.js と検出されるので、そのまま「Deploy」

または Vercel CLI を使う場合:

```bash
npm i -g vercel
vercel
```
