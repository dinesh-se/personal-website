import { NavLinks } from '@components/NavLinks';

import { Link as LinkType } from '@types';

const Footer = () => {
	const linkActiveState = 'font-semibold';
	const linkDefaultState = 'text-muted hover:text-accent';
	const links: LinkType[] = [
		{
			label: 'Home',
			href: '/',
		},
		{
			label: 'About',
			href: '#about',
		},
		{
			label: 'Writing',
			href: '#writing',
		},
		{
			label: 'Contact',
			href: '#contact',
		},
	];

	return (
		<footer
			className="m-auto flex max-w-7xl flex-col items-center justify-between
      gap-y-4 border-t
      border-line p-12 text-sm
      sm:flex-row"
		>
			<div className="space-x-4">
				<NavLinks
					links={links}
					linkActiveState={linkActiveState}
					linkDefaultState={linkDefaultState}
				/>
			</div>
			<a
				className="text-sm text-muted hover:text-accent hover:underline"
				href="https://creativecommons.org/publicdomain/zero/1.0/deed.en"
			>
				No Copyright
			</a>
		</footer>
	);
};

export default Footer;
