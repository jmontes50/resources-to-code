// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	integrations: [
		starlight({
			title: 'Recursos para codear',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/withastro/starlight' }],
			sidebar: [
				{
					label: 'Topics',
					items: [
						{ label: 'Visual Studio Code', slug: 'topics/vscode' },
						{ label: 'Técnicas para aprender a programar', slug: 'topics/learning' },
						{ label: 'Introducción a JavaScript', slug: 'topics/javascript-intro' },
						{ label: 'Laboratorio Git', slug: 'topics/git-collaborative' },
					],
				},
			],
		}),
	],
});
