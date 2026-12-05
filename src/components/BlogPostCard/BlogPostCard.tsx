import {
	ChatBubbleOvalLeftIcon,
	EyeIcon,
	HeartIcon,
} from '@heroicons/react/24/outline';
import Link from 'next/link';
import React from 'react';

import { BlogPostUI } from '@types';

const BlogPostCard: React.FC<BlogPostUI> = ({
	title,
	description,
	date,
	url,
	commentsCount,
	reactionsCount,
	pageViewsCount,
}) => {
	return (
		<div
			className="flex w-full flex-col rounded-lg overflow-hidden border border-line bg-surface p-4 shadow-xs transition hover:border-accent hover:shadow-md"
			data-testid="blog-post-card"
		>
			<Link href={url} target="_blank" className="flex flex-1 flex-col">
				<h2 className="font-semibold text-xl mb-2">{title}</h2>
				<p
					className="text-muted text-base leading-relaxed flex-1"
					data-testid="blog-post-body"
				>
					{description}
				</p>
				<div className="mt-auto flex flex-row text-muted text-sm pt-4">
					<span className="flex gap-4">
						<span className="flex gap-1 items-center">
							<HeartIcon className="inline w-4 h-4" />
							{reactionsCount}
						</span>
						<span className="flex gap-1 items-center">
							<ChatBubbleOvalLeftIcon className="inline w-4 h-4" />
							{commentsCount}
						</span>
						<span className="flex gap-1 items-center">
							<EyeIcon className="inline w-4 h-4" />
							{pageViewsCount}
						</span>
					</span>
					<time
						dateTime={date.toISOString()}
						className="ml-auto text-xs font-medium uppercase tracking-wide text-muted"
					>
						{date.toLocaleDateString('en-IN', {
							day: 'numeric',
							month: 'short',
							year: 'numeric',
						})}
					</time>
				</div>
			</Link>
		</div>
	);
};

export default BlogPostCard;
