'use client';

import Link from 'next/link';

export default function Error({ reset }: { reset: () => void }) {
	return (
		<div className="flex flex-col items-center justify-center py-16 text-center">
			<div className="mb-6 h-16 w-16 animate-pulse rounded-full bg-line" />
			<h2 className="mb-4 text-2xl font-bold">Something went wrong</h2>
			<p className="mb-8 max-w-md text-muted">
				An unexpected error occurred while loading this page.
			</p>
			<div className="flex gap-4">
				<button
					type="button"
					className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-ink transition hover:bg-accent-hover"
					onClick={() => reset()}
				>
					Try again
				</button>
				<Link
					className="rounded-md border border-line px-4 py-2 text-sm font-medium transition hover:bg-surface"
					href="/"
				>
					Go Home
				</Link>
			</div>
		</div>
	);
}
