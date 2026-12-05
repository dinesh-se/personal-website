import type { Config } from 'tailwindcss';

const config: Config = {
	content: [
		'./src/pages/**/*.{js,ts,jsx,tsx,mdx}',
		'./src/components/**/*.{js,ts,jsx,tsx,mdx}',
		'./src/app/**/*.{js,ts,jsx,tsx,mdx}',
	],
	darkMode: 'media',
	theme: {
		extend: {
			// Theme tokens; light and dark values live in src/styles/globals.css.
			colors: Object.fromEntries(
				[
					'page',
					'surface',
					'ink',
					'muted',
					'line',
					'accent',
					'accent-hover',
					'accent-ink',
				].map((name) => [name, `rgb(var(--color-${name}) / <alpha-value>)`])
			),
			backgroundImage: {
				'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
				'gradient-conic':
					'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
			},
		},
	},
	plugins: [],
};
export default config;
