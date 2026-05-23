import { Link, useParams } from "react-router";
import { MarkdownArticle } from "../components/MarkdownArticle";
import { getPostBySlug } from "../lib/posts";

export function PostPage() {
  const { slug } = useParams();
  const post = getPostBySlug(slug);

  if (!post) {
    return (
      <div className="mx-auto w-full max-w-3xl px-3">
        <article className="rounded-2xl bg-white p-6 text-slate-950 shadow-xl">
          <h1 className="text-3xl font-extrabold">Post not found</h1>
          <p className="mt-2 text-slate-700">The post may have been renamed or removed.</p>
          <Link to="/" className="mt-5 inline-block font-bold text-blue-700">
            Back home
          </Link>
        </article>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-3">
      <article className="rounded-2xl bg-white p-6 text-slate-950 shadow-xl sm:p-5">
        <Link to="/" className="text-sm font-bold text-blue-700">
          Back home
        </Link>
        <p className="mt-6 text-sm text-slate-500">{post.date}</p>
        <div className="mt-6">
          <MarkdownArticle content={post.content} />
        </div>
      </article>
    </div>
  );
}
