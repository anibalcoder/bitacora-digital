import Link from "next/link";
import type { Article } from "@/data/mock-articles";
import { formatDate } from "@/data/mock-articles";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="group flex h-full min-w-0 flex-col border-t border-line pt-5 transition-colors duration-200 hover:border-signal">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px]">
        <span className="text-signal">{article.category}</span>
        <span aria-hidden="true" className="h-3 w-px bg-line" />
        <time
          dateTime={article.publishedAt}
          className="text-muted tabular-nums"
        >
          {formatDate(article.publishedAt)}
        </time>
      </div>

      <h3 className="mt-4 text-[1.3rem] font-semibold leading-[1.16] tracking-[-0.03em] text-balance sm:text-[1.4rem]">
        <Link
          href={`/articulos/${article.slug}`}
          className="transition-colors duration-200 group-hover:text-signal"
        >
          {article.title}
        </Link>
      </h3>

      <p className="mt-3 text-[0.9375rem] leading-[1.65] text-muted text-pretty">
        {article.excerpt}
      </p>

      <div className="mt-auto flex items-center justify-between gap-4 pt-6 font-mono text-[11px] text-muted">
        <span className="truncate">Por {article.author}</span>
        <span className="shrink-0 whitespace-nowrap">
          {article.readingTimeMinutes} min
        </span>
      </div>
    </article>
  );
}
