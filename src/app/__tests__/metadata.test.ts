import { getProfile } from '@api/graphql';

import nextConfig from '../../../next.config.mjs';
import { generateMetadata } from '../page';

jest.mock('next/cache', () => ({ cacheLife: jest.fn() }));
jest.mock('@api/graphql', () => ({ getProfile: jest.fn() }));
jest.mock('@api/blog', () => ({ getBlogFeed: jest.fn() }));
jest.mock('@components/About', () => ({ About: () => null }));
jest.mock('@components/Blog', () => ({ Blog: () => null }));
jest.mock('@components/Contact', () => ({ Contact: () => null }));
jest.mock('@components/Hero', () => ({ Hero: () => null }));

const mockedGetProfile = getProfile as jest.Mock;
const SITE_URL = 'https://dineshharibabu.in';

describe('home page metadata', () => {
	it('sets canonical, Open Graph and Twitter tags from the CMS', async () => {
		mockedGetProfile.mockResolvedValue({
			success: true,
			data: {
				profile: {
					fullName: 'Jane Doe',
					metaTitle: 'Title',
					metaDescription: 'Description',
					displayPicture: { url: 'https://example.com/me.png' },
				},
			},
		});

		const metadata = await generateMetadata();
		const images = [{ url: 'https://example.com/me.png', alt: 'Jane Doe' }];

		expect(metadata.alternates).toEqual({ canonical: SITE_URL });
		expect(metadata.openGraph).toMatchObject({
			url: SITE_URL,
			title: 'Title',
			description: 'Description',
			images,
		});
		expect(metadata.twitter).toMatchObject({ card: 'summary', images });
	});

	it('omits the image and does not throw when the CMS fetch fails', async () => {
		mockedGetProfile.mockResolvedValue({ success: false });

		const metadata = await generateMetadata();

		expect(metadata.title).toBe('');
		expect(metadata.openGraph?.images).toBeUndefined();
	});
});

describe('legacy route redirects', () => {
	it('permanently redirects old pages to the homepage', async () => {
		const redirects = await nextConfig.redirects!();

		expect(
			redirects.map((r) => [r.source, r.destination, r.permanent])
		).toEqual([
			['/about', '/#about', true],
			['/blog', '/#writing', true],
			['/projects', '/', true],
			['/uses', '/', true],
		]);
	});
});
