// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	integrations: [
		starlight({
			title: 'iscony',
			description: 'ソフトテニス大会の運営システム iscony の紹介と使い方',
			defaultLocale: 'root',
			locales: {
				root: { label: '日本語', lang: 'ja' },
			},
			customCss: ['./src/styles/custom.css'],
			sidebar: [
				{
					label: 'はじめに',
					items: [
						{ label: 'isconyとは', slug: 'guide/what-is-iscony' },
						{ label: '基本の考え方', slug: 'guide/concepts' },
						{ label: '大会運営の流れ', slug: 'guide/workflow' },
					],
				},
				{
					label: '大会の準備',
					items: [
						{ label: '大会とカテゴリを作る', slug: 'prepare/tournament-and-categories' },
						{ label: '参加者名簿', slug: 'prepare/participants' },
						{ label: 'Stage(リーグ・トーナメント)', slug: 'prepare/stages' },
						{ label: '日程・コート・配置', slug: 'prepare/schedule' },
						{ label: 'CSVでまとめて取り込む', slug: 'prepare/csv-import' },
						{ label: '大会設定と一般公開', slug: 'prepare/settings-and-publish' },
						{ label: '採点票と印刷', slug: 'prepare/score-sheets' },
					],
				},
				{
					label: '当日の運営',
					items: [
						{ label: '当日の入口', slug: 'day-of/entrances' },
						{ label: '進行表(本部)', slug: 'day-of/schedule-board' },
						{ label: '結果入力', slug: 'day-of/result-input' },
						{ label: '次のStageへの反映', slug: 'day-of/advancement' },
						{ label: '選手変更・当日の追加', slug: 'day-of/changes' },
						{ label: '棄権・リタイア・追加対戦', slug: 'day-of/retirement' },
					],
				},
				{
					label: '参加者・観覧者向け',
					items: [{ label: '公開画面の見方', slug: 'public/viewing' }],
				},
				{
					label: 'もしものとき',
					items: [{ label: 'スナップショットとバックアップ', slug: 'safety/backup' }],
				},
				{
					label: 'リファレンス',
					items: [
						{ label: 'メニュー早見表', slug: 'reference/menus' },
						{ label: '用語集', slug: 'reference/glossary' },
						{ label: 'よくある質問', slug: 'reference/faq' },
					],
				},
			],
		}),
	],
});
