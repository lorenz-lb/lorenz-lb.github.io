import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ command, isPreview }) => {
	const dev = command === 'serve' && isPreview !== true;

	return {
		plugins: [
			tailwindcss(),
			sveltekit({
				adapter: adapter({
					pages: 'build/',
					assets: 'build/',
					fallback: undefined
				}),
				paths: { base: '' },
				prerender: { entries: dev ? [] : ['*'] }
			})
		]
	};
});

