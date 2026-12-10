# iscony-site

ソフトテニス大会運営システム **iscony** の紹介・使い方案内サイト(Astro + Starlight)。

## 開発

Node.js 20 以上(LTS推奨)が必要です。

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/ に静的サイトを出力
npm run preview  # ビルド結果の確認
```

## 構成

```
src/content/docs/
├─ index.mdx          トップページ
├─ about/             紹介(はじめに・isconyでできること・ご利用にあたって)
├─ manual/            マニュアル
│  ├─ guide/          isconyの基本
│  ├─ prepare/        大会の前
│  ├─ day-of/         大会の当日
│  ├─ public/         公開画面の見方(大会の当日)
│  ├─ safety/         もしものとき
│  └─ reference/      メニュー早見表・用語集
└─ faq.md             FAQ
```

サイドバーは `astro.config.mjs` で定義しています。ページを追加したら、そこにも追記してください。

内容は `/root/stupro/docs` の設計メモ・画面一覧(2026-11-30時点)をもとに書いています。iscony本体の画面が変わったら、該当ページを更新してください。
