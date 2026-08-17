# ゴルフ場天気予報 (Golf Weather)

ゴルフ場をリストから選び、日付を指定すると、その日の日中帯（6/9/12/15/18時）の天気予報を表示するシンプルなアプリです。

## 機能

- ゴルフ場を選択
- 日付を選択（本日から16日先まで）
- 選んだ日の日中帯の天気予報（天気アイコン・気温・降水確率・風速）を時間帯別に表示
- 日本語UI

天気データは [Open-Meteo](https://open-meteo.com/)（無料・APIキー不要）から取得しています。予報はゴルフ場が所在するエリアの気象データに基づく参考値です。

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
