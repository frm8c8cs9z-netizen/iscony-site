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
├─ guide/             はじめに(isconyとは・基本の考え方・運営の流れ)
├─ prepare/           大会の準備
├─ day-of/            当日の運営
├─ public/            参加者・観覧者向け
├─ safety/            スナップショットとバックアップ
└─ reference/         メニュー早見表・用語集・FAQ
```

サイドバーは `astro.config.mjs` で定義しています。ページを追加したら、そこにも追記してください。

内容は `/root/stupro/docs` の設計メモ・画面一覧(2026-11-30時点)をもとに書いています。iscony本体の画面が変わったら、該当ページを更新してください。
