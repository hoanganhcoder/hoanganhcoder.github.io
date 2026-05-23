import { useEffect, useRef, useState } from "react";
import { BlogCard } from "../components/BlogCard";
import { ProfileCard } from "../components/ProfileCard";
import { posts } from "../lib/posts";

const GITHUB_USER = "hoanganhcoder";

function clamp(value, min, max) {
	return Math.min(max, Math.max(min, value));
}

function formatDate(value) {
	try {
		return new Date(value).toLocaleDateString("en-GB", {
			day: "2-digit",
			month: "short",
			year: "numeric",
		});
	} catch {
		return "";
	}
}

const profileStacks = [
	{ label: "React", icon: "https://cdn.simpleicons.org/react/white" },
	{ label: "Vite", icon: "https://cdn.simpleicons.org/vite/white" },
	{ label: "Tailwind CSS", icon: "https://cdn.simpleicons.org/tailwindcss/white" },
	{ label: "Node.js", icon: "https://cdn.simpleicons.org/nodedotjs/white" },
	{ label: "Express", icon: "https://cdn.simpleicons.org/express/white" },
	{ label: "Django", icon: "https://cdn.simpleicons.org/django/white" },
	{ label: "Next.js", icon: "https://cdn.simpleicons.org/nextdotjs/white" },
	{ label: "Fastapi", icon: "https://cdn.simpleicons.org/fastapi/white" },
];

const profileLanguages = [
	{ label: "JavaScript", icon: "https://cdn.simpleicons.org/javascript/white" },
	{ label: "TypeScript", icon: "https://cdn.simpleicons.org/typescript/white" },
	{ label: "Python", icon: "https://cdn.simpleicons.org/python/white" },
	{ label: "HTML", icon: "https://cdn.simpleicons.org/html5/white" },
	{ label: "CSS", icon: "https://cdn.simpleicons.org/css/white" },
	{ label: "SQL", icon: "https://cdn.simpleicons.org/mysql/white" },
	{ label: "Mongodb", icon: "https://cdn.simpleicons.org/mongodb/white" },
	{ label: "Go", icon: "https://cdn.simpleicons.org/go/white" },
	{ label: "Rust", icon: "https://cdn.simpleicons.org/rust/white" },
	{ label: "C++", icon: "https://cdn.simpleicons.org/cplusplus/white" },
	{ label: "Php", icon: "https://cdn.simpleicons.org/php/white" },
];

export function HomePage() {
	const [visibleSections, setVisibleSections] = useState(1);
	const [currentPage, setCurrentPage] = useState(1);
	const [profile, setProfile] = useState(null);
	const [repos, setRepos] = useState([]);
	const [error, setError] = useState("");
  const [isAudioPlaying, setIsAudioPlaying] = useState(true);
	const sentinelRef = useRef(null);
	const scrollerRef = useRef(null);
	const audioRef = useRef(null);

	const AMBIENT_STREAM_URL =
		"https://upload.wikimedia.org/wikipedia/commons/transcoded/9/91/Brook_sound.ogg/Brook_sound.ogg.mp3";

	useEffect(() => {
		let active = true;

		async function loadGithubData() {
			try {
				const [profileRes, reposRes] = await Promise.all([
					fetch(`https://api.github.com/users/${GITHUB_USER}`),
					fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=6`),
				]);

				if (!profileRes.ok || !reposRes.ok) throw new Error("GitHub API request failed");

				const profileData = await profileRes.json();
				const reposData = await reposRes.json();
				if (!active) return;

				setProfile(profileData);
				setRepos(
					reposData
						.filter((repo) => !repo.fork)
						.sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
						.slice(0, 6),
				);
			} catch {
				if (!active) return;
				setError("Cannot load GitHub data right now.");
			}
		}

		loadGithubData();
		return () => {
			active = false;
		};
	}, []);

	useEffect(() => {
		const audio = new Audio(AMBIENT_STREAM_URL);
		audio.loop = true;
		audio.volume = 0.28;
		audio.preload = "none";
		audioRef.current = audio;

    const tryPlay = async () => {
      try {
        await audio.play();
        setIsAudioPlaying(true);
      } catch {
        setIsAudioPlaying(false);
      }
    };

		tryPlay();

		const unlockAudio = () => {
			if (audio.paused) {
				void tryPlay();
			}
		};

		window.addEventListener("pointerdown", unlockAudio, { once: true });
		window.addEventListener("keydown", unlockAudio, { once: true });

		return () => {
			window.removeEventListener("pointerdown", unlockAudio);
			window.removeEventListener("keydown", unlockAudio);
			audio.pause();
			audio.src = "";
		};
	}, []);

	useEffect(() => {
		const node = sentinelRef.current;
		if (!node) return;

		const observer = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				setVisibleSections((prev) => Math.min(prev + 1, 4));
			},
			{ threshold: 0.4 },
		);

		observer.observe(node);
		return () => observer.disconnect();
	}, []);

	useEffect(() => {
		const scroller = scrollerRef.current;
		if (!scroller) return;

		const onScroll = () => {
			const pageHeight = scroller.clientHeight;
			const page = Math.round(scroller.scrollTop / pageHeight) + 1;
			setCurrentPage(clamp(page, 1, visibleSections));
		};

		onScroll();
		scroller.addEventListener("scroll", onScroll, { passive: true });
		return () => scroller.removeEventListener("scroll", onScroll);
	}, [visibleSections]);

	const scrollPage = (direction) => {
		const scroller = scrollerRef.current;
		if (!scroller) return;
		const pageHeight = scroller.clientHeight;
		const targetPage = clamp(currentPage + direction, 1, visibleSections);
		scroller.scrollTo({ top: (targetPage - 1) * pageHeight, behavior: "smooth" });
	};

	const toggleAudio = async () => {
		const audio = audioRef.current;
		if (!audio) return;

		if (audio.paused) {
			try {
				await audio.play();
				setIsAudioPlaying(true);
			} catch {
				setIsAudioPlaying(false);
			}
			return;
		}

		audio.pause();
		setIsAudioPlaying(false);
	};

	const glassCard =
		"relative overflow-hidden rounded-xl border border-white/50 bg-black/20 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_0_9px_rgba(0,0,0,0.2),0_3px_8px_rgba(0,0,0,0.15)] backdrop-blur-sm before:pointer-events-none before:absolute before:inset-0 before:rounded-xl before:bg-gradient-to-br before:from-white/60 before:via-transparent before:to-transparent before:opacity-70 after:pointer-events-none after:absolute after:inset-0 after:rounded-xl after:bg-gradient-to-tl after:from-white/30 after:via-transparent after:to-transparent after:opacity-50";

	return (
		<div
			ref={scrollerRef}
			className="relative h-[calc(100vh-2.2rem)] overflow-y-auto overflow-x-hidden [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden snap-y snap-mandatory"
		>
			<button
				className="fixed top-4 left-4 z-40 inline-flex h-10 items-center gap-2 rounded-full border border-white/40 bg-black/30 px-4 text-sm font-semibold text-white backdrop-blur-sm"
				onClick={() => void toggleAudio()}
				type="button"
				aria-label={isAudioPlaying ? "Pause brook sound" : "Play brook sound"}
			>
				<span aria-hidden="true">{isAudioPlaying ? "||" : ">"}</span>
				<span>{isAudioPlaying ? "Brook on" : "Brook off"}</span>
			</button>

			{currentPage > 1 && (
				<button
					className="fixed top-4 left-1/2 z-40 inline-flex h-9 w-9 -translate-x-1/2 animate-bounce items-center justify-center rounded-full border border-white/40 bg-black/30 text-white backdrop-blur-sm"
					onClick={() => scrollPage(-1)}
					type="button"
					aria-label="Scroll up"
				>
					↑
				</button>
			)}

			{currentPage < visibleSections && (
				<button
					className="fixed bottom-4 left-1/2 z-40 inline-flex h-9 w-9 -translate-x-1/2 animate-bounce items-center justify-center rounded-full border border-white/40 bg-black/30 text-white backdrop-blur-sm"
					onClick={() => scrollPage(1)}
					type="button"
					aria-label="Scroll down"
				>
					↓
				</button>
			)}

			<div className="mx-auto grid w-full max-w-4xl gap-4 px-3 md:px-0">
				<section className="grid min-h-[calc(100vh-2.2rem)] place-items-center snap-start sm:min-h-[calc(100vh-1.4rem)]">
					<ProfileCard profile={profile} glassCard={glassCard} />
				</section>

				{visibleSections >= 2 && (
					<section className="grid min-h-[calc(100vh-2.2rem)] place-items-center snap-start sm:min-h-[calc(100vh-1.4rem)]">
						<section className={`${glassCard} w-full text-center sm:p-4`}>
							<div className="relative z-10">
								<p className="m-0 text-xs font-bold tracking-[0.04em] text-white/90 uppercase">Thông tin</p>
								<h1 className="my-2 text-4xl leading-tight font-extrabold text-white md:text-5xl">{profile?.name || "Hoang Anh"}</h1>
								<p className="m-0 mt-3 text-lg text-white/85">
									👋 Yo, I’m Hoang Anh 🇻🇳 <br />Freelance dev — Việt Nam made.
								</p>
								<div className="mt-6 space-y-4">
									<div>
										<p className="mb-2 text-xs font-semibold uppercase tracking-[0.08em] text-white/70">Tech Stack</p>
										<div className="flex flex-wrap justify-center gap-2">
											{profileStacks.map((item) => (
												<span key={item.label} className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-3 py-1 text-sm text-white/90">
													<img src={item.icon} alt="" className="h-3.5 w-3.5" />
													{item.label}
												</span>
											))}
										</div>
									</div>
									<div>
										<p className="mb-2 text-xs font-semibold uppercase tracking-[0.08em] text-white/70">Languages</p>
										<div className="flex flex-wrap justify-center gap-2">
											{profileLanguages.map((item) => (
												<span key={item.label} className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-1 text-sm text-white/85">
													<img src={item.icon} alt="" className="h-3.5 w-3.5" />
													{item.label}
												</span>
											))}
										</div>
									</div>
								</div>
							</div>
						</section>
					</section>
				)}

				{visibleSections >= 3 && (
					<section className="grid min-h-[calc(100vh-2.2rem)] place-items-center snap-start sm:min-h-[calc(100vh-1.4rem)]">
						<section className="w-full">
							<h2 className="mb-4 text-center font-bold tracking-[0.03em] text-white/90">Bài Viết</h2>
							<div className="mx-auto grid max-w-3xl grid-cols-1 justify-items-center gap-4 md:grid-cols-2" id="blog">
								{posts.map((post) => (
									<BlogCard key={post.slug} post={post} />
								))}
							</div>
						</section>
					</section>
				)}

				{visibleSections >= 4 && (
					<section className="grid min-h-[calc(100vh-2.2rem)] place-items-center snap-start sm:min-h-[calc(100vh-1.4rem)]">
						<section className="w-full">
							<h2 className="mb-4 text-center text-base tracking-[0.03em] text-white/90">Latest GitHub Repositories</h2>
							{error && <p className="mb-3 text-center text-sm text-red-200">{error}</p>}
							<div className="grid grid-cols-1 gap-4 md:grid-cols-2" id="repos">
								{repos.map((repo) => (
									<article key={repo.id} className={`${glassCard} w-full min-w-0 text-left`}>
										<div className="relative z-10">
											<p className="m-0 text-xs text-white/80">{formatDate(repo.updated_at)}</p>
											<h3 className="my-2 break-words text-2xl font-bold leading-tight text-white">{repo.name}</h3>
											<p className="m-0 min-h-12 break-words text-sm text-white/85">{repo.description || "No description"}</p>
											<div className="mt-3 flex flex-wrap gap-2 text-xs text-white/85">
												<span className="rounded-full border border-white/30 bg-white/20 px-2 py-0.5">* {repo.stargazers_count}</span>
												<span className="rounded-full border border-white/30 bg-white/20 px-2 py-0.5">{repo.language || "N/A"}</span>
											</div>
											<a href={repo.html_url} target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm font-bold text-white hover:text-blue-100">
												Open repository
											</a>
										</div>
									</article>
								))}
							</div>
						</section>
					</section>
				)}

				{visibleSections < 4 && (
					<div ref={sentinelRef} className="min-h-12 text-center text-sm text-white/75" aria-hidden="true">
						Scroll down to load more
					</div>
				)}
			</div>
		</div>
	);
}
