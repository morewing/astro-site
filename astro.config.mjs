// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import preact from '@astrojs/preact';
import UnoCSS from 'unocss/astro';

// https://astro.build/config
export default defineConfig({
	server: {
		host: '0.0.0.0',
		port: 35000,
	},
	integrations: [
		starlight({
			title: '我的文档',
			// 单语言站点：只声明根语言为简体中文，不启用多语言（无语言切换器、无 i18n 路由前缀）
			locales: {
				root: { label: '简体中文', lang: 'zh-CN' },
			},
			components: {
				ThemeSelect: './src/components/ThemeSelect.astro',
			},
			customCss: ['./src/styles/custom.css'],
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/withastro/starlight' }],
			sidebar: [
				{
					label: '示例文档',
					items: [
						{ label: '组件与扩展组件', slug: 'components-showcase' },
						{ label: '极端排版测试', slug: 'typography-stress-test' },
					],
				},
				{
					label: 'Guides',
					items: [
						// Each item here is one entry in the navigation menu.
						{ label: 'Example Guide', slug: 'guides/example' },
					],
				},
				{
					label: 'Reference',
					items: [{ autogenerate: { directory: 'reference' } }],
				},
			],
		}),
		preact(),
		UnoCSS(),
	],
});
