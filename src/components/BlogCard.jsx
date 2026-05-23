import { Link } from "react-router";

export function BlogCard({ post }) {
	return (
		<article className="relative w-full min-w-0 overflow-hidden rounded-xl border border-white/50 bg-black/20 p-5 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_0_9px_rgba(0,0,0,0.2),0_3px_8px_rgba(0,0,0,0.15)] backdrop-blur-sm before:pointer-events-none before:absolute before:inset-0 before:rounded-xl before:bg-gradient-to-br before:from-white/60 before:via-transparent before:to-transparent before:opacity-70 after:pointer-events-none after:absolute after:inset-0 after:rounded-xl after:bg-gradient-to-tl after:from-white/30 after:via-transparent after:to-transparent after:opacity-50">
			<div className="relative z-10">
				<p className="text-xs text-white/80">{post.date}</p>
				<Link to={`/blog/${post.slug}`}>
					<h3 className="mt-2 break-words text-2xl font-bold leading-tight text-white">{post.title}</h3>
				</Link>
				<p className="mt-3 break-words text-sm leading-6 text-white/85">{post.excerpt}</p>
				<div className="mt-4 flex flex-wrap gap-2">
					{post.tags.map((tag) => (
						<span key={tag} className="rounded-full border border-white/30 bg-white/20 px-2 py-0.5 text-xs text-white">
							{tag}
						</span>
					))}
				</div>
				<div className="mt-5 flex items-center gap-2 fixed bottom-4 right-4">
					<Link to={`/blog/${post.slug}`} className="mt-5 inline-block text-sm font-bold text-white hover:text-blue-100">
						Read post
					</Link>
				</div>
			</div>
		</article>
	);
}
