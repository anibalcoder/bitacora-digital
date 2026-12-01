import Link from "next/link";
import type { Article } from "@/data/mock-articles";
import { formatDate } from "@/data/mock-articles";

export function RelatedArticles({ items }: { items: Article[] }) {
  if (items.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="relacionados-title" className="mt-20">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-5">
        <h2 id="relacionados-title" className="heading-section">
          Sigue leyendo
        </h2>
        <Link
          href="/#reciente"
          className="inline-flex min-h-9 items-center text-[12px] font-medium text-muted transition-colors duration-200 hover:text-signal"
        >
          Ver todas las notas
        </Link>
      </div>

      <ul className="grid gap-x-8 gap-y-10 pt-8 sm:grid-cols-3">
        {items.map((article) => (
          <li key={article.slug} className="min-w-0 border-t border-line pt-4">
            <p className="flex flex-wrap items-center gap-x-3 font-mono text-[11px]">
              <span className="text-signal">{article.category}</span>
              <span aria-hidden="true" className="h-3 w-px bg-line" />
              <span className="text-muted tabular-nums">
                {article.readingTimeMinutes} min
              </span>
            </p>

            <h3 className="mt-3 text-[1.15rem] font-semibold leading-tight tracking-[-0.02em] text-balance">
              <Link
                href={`/articulos/${article.slug}`}
                className="transition-colors duration-200 hover:text-signal"
              >
                {article.title}
              </Link>
            </h3>

            <div className="mt-3 flex flex-wrap items-center gap-x-3 font-mono text-[11px] text-muted">
              <span>Por {article.author}</span>
              <span aria-hidden="true" className="h-3 w-px bg-line" />
              <time dateTime={article.publishedAt} className="tabular-nums">
                {formatDate(article.publishedAt)}
              </time>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
