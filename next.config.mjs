/** @type {import('next').NextConfig} */

const nextConfig = {
	reactStrictMode: true,
	cacheComponents: true,
	// Keep the pre-16.5 prefetch behaviour (the site is a single page).
	partialPrefetching: false,
	// Routes from the old multi-page site now live as sections on the homepage.
	async redirects() {
		return [
			{ source: '/about', destination: '/#about', permanent: true },
			{ source: '/blog', destination: '/#writing', permanent: true },
			{ source: '/projects', destination: '/', permanent: true },
			{ source: '/uses', destination: '/', permanent: true },
		];
	},
	webpack(config) {
		config.module.rules.push({
			test: /\.svg$/,
			use: ['@svgr/webpack'],
		});

		return config;
	},
	images: {
		remotePatterns: [
			{
				protocol: 'https',
				hostname: '**.graphassets.com',
			},
		],
	},
};

export default nextConfig;
