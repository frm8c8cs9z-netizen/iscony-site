// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	site: 'https://iscony.com',
	integrations: [
		starlight({
			title: 'iscony',
			description: 'ソフトテニス大会の運営システム iscony の紹介と使い方',
			defaultLocale: 'root',
			locales: {
				root: { label: '日本語', lang: 'ja' },
			},
			customCss: ['./src/styles/custom.css'],
			components: { Hero: './src/components/Hero.astro' },
			sidebar: [
				{
					label: '紹介',
					items: [
						{ label: 'はじめに', slug: 'about/introduction' },
						{ label: 'ご利用にあたって', slug: 'about/terms' },
						{ label: 'isconyでできること', slug: 'about/features' },
					],
				},
				{
					label: 'マニュアル',
					items: [
						{
							label: 'isconyの基本',
							items: [
								{ label: '基本の考え方', slug: 'manual/basics/concepts' },
								{ label: '大会運営の流れ', slug: 'manual/basics/workflow' },
							],
						},
						{
							label: '大会の組み立て方',
							items: [
								{ label: '全体像: 参加者・Stage・試合進行', slug: 'manual/build/overview' },
								{ label: 'Stageの考え方', slug: 'manual/build/stages' },
								{ label: 'トーナメントのマッチコード', slug: 'manual/build/match-codes' },
							],
						},
						{
							label: '大会の前',
							items: [
								{ label: '大会を作る', slug: 'manual/prepare/tournament-and-categories' },
								{ label: 'CSVで大会の構成を取り込む', slug: 'manual/prepare/csv-import' },
								{ label: 'カテゴリ・参加者名簿を確かめる', slug: 'manual/prepare/participants' },
								{ label: 'Stageと枠の配置を確かめる', slug: 'manual/prepare/stages' },
								{ label: '日程・コート・試合順を確かめる', slug: 'manual/prepare/schedule' },
								{ label: '大会設定と一般公開', slug: 'manual/prepare/settings-and-publish' },
								{ label: 'スコアシートと印刷', slug: 'manual/prepare/score-sheets' },
							],
						},
						{
							label: 'CSVの書き方',
							items: [
								{ label: '参加者CSVの書き方', slug: 'manual/csv/participants' },
								{ label: 'Stage枠CSVの考え方', slug: 'manual/csv/stage-slots' },
								{ label: '試合進行CSVの書き方', slug: 'manual/csv/schedule' },
								{ label: 'ケース1: 総当たりリーグだけ', slug: 'manual/csv/case1-league' },
								{ label: 'ケース2: 予選リーグ → 決勝トーナメント', slug: 'manual/csv/case2-league-to-tournament' },
								{ label: 'ケース3: トーナメントだけ(シードは自動)', slug: 'manual/csv/case3-tournament' },
								{ label: 'ケース4: 開始回戦で形を決めるトーナメント', slug: 'manual/csv/case4-irregular-tournament' },
								{ label: 'ケース5: 予選リーグから順位別リーグへ', slug: 'manual/csv/case5-league-to-league' },
								{ label: 'ケース6: 本戦トーナメントから順位決定戦へ', slug: 'manual/csv/case6-tournament-to-tournament' },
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
								{ label: '公開画面の見方', slug: 'manual/day-of/public-view' },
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
