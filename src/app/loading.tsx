export default function Loading() {
	return (
		<>
			<section className="grid gap-10 pt-16 pb-12 md:grid-cols-[1fr_auto] md:items-center">
				<div className="space-y-6">
					<p className="text-base font-medium tracking-[0.2em] text-muted uppercase">
						Hello, I am
					</p>
					<span className="inline-block h-14 w-64 animate-pulse rounded-sm bg-line" />
					<p className="max-w-2xl">
						<span className="inline-block h-6 w-3/4 animate-pulse rounded-sm bg-line" />
						<span className="mt-2 block h-6 w-2/3 animate-pulse rounded-sm bg-line" />
					</p>
				</div>
				<div className="mx-auto h-48 w-48 animate-pulse rounded-full bg-line md:h-64 md:w-64" />
			</section>

			<section className="py-16">
				<span className="inline-block h-9 w-40 animate-pulse rounded-sm bg-line" />
				<div className="mt-8 grid gap-12 lg:grid-cols-[1.6fr_1fr]">
					<div className="space-y-4">
						{[1, 2, 3, 4].map((i) => (
							<span
								key={i}
								className="block h-4 w-full animate-pulse rounded-sm bg-line"
							/>
						))}
					</div>
					<div className="h-fit rounded-2xl border border-line bg-surface p-6">
						{[1, 2, 3, 4].map((i) => (
							<span
								key={i}
								className="mt-3 block h-3 w-full animate-pulse rounded-sm bg-line"
							/>
						))}
					</div>
				</div>
			</section>

			<section className="py-16">
				<span className="inline-block h-9 w-64 animate-pulse rounded-sm bg-line" />
				<div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
					{[1, 2, 3].map((i) => (
						<div
							key={i}
							data-testid="blog-card-skeleton"
							className="w-full overflow-hidden rounded-lg border border-line bg-surface p-4 shadow-xs"
						>
							<span className="block h-5 w-4/5 animate-pulse rounded-sm bg-line" />
							<span className="mt-3 block h-4 w-full animate-pulse rounded-sm bg-line" />
							<span className="mt-2 block h-4 w-2/3 animate-pulse rounded-sm bg-line" />
						</div>
					))}
				</div>
			</section>
		</>
	);
}
