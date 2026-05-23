import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export function MarkdownArticle({ content }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        h1: ({ children }) => <h1 className="mb-4 text-3xl font-extrabold leading-tight text-slate-950">{children}</h1>,
        h2: ({ children }) => <h2 className="mt-7 mb-3 text-2xl font-bold text-slate-950">{children}</h2>,
        h3: ({ children }) => <h3 className="mt-6 mb-2 text-xl font-bold text-slate-950">{children}</h3>,
        p: ({ children }) => <p className="my-4 leading-7 text-slate-700">{children}</p>,
        ul: ({ children }) => <ul className="my-4 list-disc space-y-2 pl-6 text-slate-700">{children}</ul>,
        li: ({ children }) => <li className="leading-7">{children}</li>,
        a: ({ children, href }) => (
          <a className="font-semibold text-blue-700 underline underline-offset-4" href={href} target="_blank" rel="noreferrer">
            {children}
          </a>
        ),
        code: ({ children }) => <code className="rounded bg-slate-200 px-1.5 py-0.5 text-sm text-slate-950">{children}</code>,
        pre: ({ children }) => <pre className="my-5 overflow-x-auto rounded-lg bg-slate-950 p-4 text-slate-100">{children}</pre>,
      }}
    >
      {content}
    </ReactMarkdown>
  );
}
