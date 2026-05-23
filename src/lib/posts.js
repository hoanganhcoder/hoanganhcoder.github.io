const postModules = import.meta.glob("../posts/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

function slugFromPath(path) {
  return path.split("/").pop().replace(/\.md$/, "");
}

function parseFrontmatter(raw) {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!match) {
    return { data: {}, content: raw };
  }

  const data = {};
  for (const line of match[1].split("\n")) {
    const [key, ...rest] = line.split(":");
    if (!key || rest.length === 0) continue;
    data[key.trim()] = rest.join(":").trim();
  }

  return {
    data,
    content: raw.slice(match[0].length),
  };
}

export const posts = Object.entries(postModules)
  .map(([path, raw]) => {
    const { data, content } = parseFrontmatter(raw);

    return {
      slug: slugFromPath(path),
      title: data.title || slugFromPath(path),
      date: data.date || "",
      excerpt: data.excerpt || "",
      tags: data.tags ? data.tags.split(",").map((tag) => tag.trim()) : [],
      content,
    };
  })
  .sort((a, b) => new Date(b.date) - new Date(a.date));

export function getPostBySlug(slug) {
  return posts.find((post) => post.slug === slug);
}
