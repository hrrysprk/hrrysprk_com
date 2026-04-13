import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),
	kit: {
		adapter: adapter({
			pages: 'build',
			assets: 'build',
			fallback: '404.html',
			precompress: false,
			strict: true
		}),
		// Custom domain (hrrysprk.com) serves the site at URL root — no base path.
		paths: {
			base: ''
		},
		prerender: {
			entries: ['*'],
			handleHttpError: ({ path }) => {
				// Allow missing images during prerender
				if (path.includes('/images/')) {
					return;
				}
				throw new Error(`404 ${path}`);
			}
		}
	}
};

export default config;
