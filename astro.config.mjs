// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	integrations: [
		starlight({
			title: 'Iscony',
			description: 'ソフトテニス大会の運営システム Iscony の紹介と使い方',
			defaultLocale: 'root',
			locales: {
				root: { label: '日本語', lang: 'ja' },
			},
			customCss: ['./src/styles/custom.css'],
			sidebar: [
				{
					label: '紹介',
					items: [
						{ label: 'はじめに', slug: 'about/introduction' },
						{ label: 'Isconyでできること', slug: 'about/features' },
						{ label: 'ご利用にあたって', slug: 'about/terms' },
					],
				},
				{
					label: 'マニュアル',
					items: [
						{
							label: 'Isconyの基本',
							items: [
								{ label: '基本の考え方', slug: 'manual/guide/concepts' },
								{ label: '大会運営の流れ', slug: 'manual/guide/workflow' },
							],
						},
						{
							label: '大会の前',
							items: [
								{ label: '大会とカテゴリを作る', slug: 'manual/prepare/tournament-and-categories' },
								{ label: '参加者名簿', slug: 'manual/prepare/participants' },
								{ label: 'Stage(リーグ・トーナメント)', slug: 'manual/prepare/stages' },
								{ label: '日程・コート・配置', slug: 'manual/prepare/schedule' },
								{ label: 'CSVでまとめて取り込む', slug: 'manual/prepare/csv-import' },
								{ label: '大会設定と一般公開', slug: 'manual/prepare/settings-and-publish' },
								{ label: '採点票と印刷', slug: 'manual/prepare/score-sheets' },
							],
						},
						{
							label: '大会の当日',
							items: [
								{ label: '当日の入口', slug: 'manual/day-of/entrances' },
								{ label: '進行表(本部)', slug: 'manual/day-of/schedule-board' },
								{ label: '結果入力', slug: 'manual/day-of/result-input' },
								{ label: '次のStageへの反映', slug: 'manual/day-of/advancement' },
								{ label: '選手変更・当日の追加', slug: 'manual/day-of/changes' },
								{ label: '棄権・リタイア・追加対戦', slug: 'manual/day-of/retirement' },
								{ label: '公開画面の見方', slug: 'manual/public/viewing' },
							],
						},
						{
							label: 'もしものとき',
							items: [
								{ label: 'スナップショットとバックアップ', slug: 'manual/safety/backup' },
							],
						},
						{
							label: 'リファレンス',
							items: [
								{ label: 'メニュー早見表', slug: 'manual/reference/menus' },
								{ label: '用語集', slug: 'manual/reference/glossary' },
							],
						},
					],
				},
				{ label: 'FAQ', slug: 'faq' },
			],
		}),
	],
});
