export function ProfileCard({ profile, glassCard }) {
	const name = profile?.name || "Hoang Anh";
	const login = profile?.login || "hoanganhcoder";
	const avatar = profile?.avatar_url
	const role = profile?.bio || "Full-stack developer";

	const socialIcons = [
		{ label: "Facebook", href: "https://www.facebook.com/hoanganhvazuta", icon: "https://cdn.simpleicons.org/facebook/white" },
		{ label: "Instagram", href: "https://www.instagram.com/hoanganhvazuta", icon: "https://cdn.simpleicons.org/instagram/white" },
		{ label: "YouTube", href: "https://youtube.com/", icon: "https://cdn.simpleicons.org/youtube/white" },
		{ label: "TikTok", href: "https://www.tiktok.com/@hoanganh.6500", icon: "https://cdn.simpleicons.org/tiktok/white" },
		{ label: "Telegram", href: "https://t.me/@HoangAnhVazuta", icon: "https://cdn.simpleicons.org/telegram/white" },
	];

	const socialMeta = [
		profile?.location ? `Location: ${profile.location}` : null,
		profile?.company ? `Company: ${profile.company}` : null,
		profile?.blog ? `Blog: ${profile.blog}` : null,
	].filter(Boolean);

	return (
		<section className="flex justify-center">
			<article className={`${glassCard} w-full max-w-[28rem] text-center sm:max-w-none`}>
				<div className="relative z-10">
					<img src={avatar} alt={name} className="mx-auto mb-3 h-24 w-24 rounded-full border-2 border-white/30 object-cover" />
					<h2 className="text-3xl font-bold leading-none text-white">{name}</h2>
					<p className="mt-1 text-white/85">@{login}</p>
					<p className="mt-1 mb-3 text-sm text-white/80">{role}</p>

					<div className="mb-3 flex flex-wrap justify-center gap-2">
						{socialIcons.map((item) => (
							<a key={item.label} href={item.href} target="_blank" rel="noreferrer" aria-label={item.label} className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/30 bg-white/20">
								<img src={item.icon} alt="" className="h-4 w-4" />
							</a>
						))}
					</div>

				</div>
			</article>
		</section>
	);
}
