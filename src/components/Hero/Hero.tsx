import Image from 'next/image';

export interface HeroProps {
	displayPictureUrl: string;
	name: string;
	summary: string;
}

const Hero = ({ displayPictureUrl, name, summary }: HeroProps) => {
	return (
		<section
			id="hero"
			aria-label="Introduction"
			className="grid gap-10 pt-16 pb-12 md:grid-cols-[1fr_auto] md:items-center"
		>
			<div className="space-y-6">
				<p className="text-base font-medium tracking-[0.2em] text-muted uppercase">
					Hello, I am
				</p>
				<h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl">
					<span className="bg-linear-to-r/srgb from-sky-600 via-indigo-600 to-fuchsia-600 bg-clip-text text-transparent dark:from-sky-400 dark:via-indigo-400 dark:to-fuchsia-400">
						{name}
					</span>
				</h1>
				<p className="max-w-2xl text-lg leading-relaxed text-muted">
					{summary}
				</p>
			</div>
			{displayPictureUrl && (
				<div className="mx-auto rounded-[19px] bg-linear-to-br/srgb from-sky-600 via-indigo-600 to-fuchsia-600 p-[3px] dark:from-sky-400 dark:via-indigo-400 dark:to-fuchsia-400">
					<div className="relative h-48 w-48 overflow-hidden rounded-2xl md:h-64 md:w-64">
						<Image
							src={displayPictureUrl}
							alt={name}
							className="object-cover"
							fill
							sizes="(max-width: 768px) 12rem, 16rem"
							priority
						/>
					</div>
				</div>
			)}
		</section>
	);
};

export default Hero;
