import type { Article } from "@/data/mock-articles";
import { formatDate } from "@/data/mock-articles";
import Link from "next/link";

export function FeaturedList({ articles }: { articles: Article[] }) {
  return (
    <section
      id="seleccion"
      aria-labelledby="seleccion-title"
      className="border-t border-line bg-wash"
    >
      <div className="shell py-16 lg:py-24">
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="flex items-center gap-3 lg:col-span-8">
            <span aria-hidden="true" className="h-6 w-1 bg-signal" />
            <h2 id="seleccion-title" className="heading-section">
              Selección de la semana
            </h2>
          </div>

          <p className="max-w-md text-[13px] leading-[1.65] text-muted text-pretty lg:col-span-4 lg:justify-self-end">
            Cuatro lecturas para ordenar la semana: del código que se escribe
            solo a la IA que ya llega a la cartelera.
          </p>
        </div>

        <ol className="mt-10 border-t border-line">
          {articles.map((article, index) => (
            <li key={article.slug} className="border-b border-line">
              <article className="group grid grid-cols-[1.75rem_1fr] gap-x-4 gap-y-3 py-6 lg:grid-cols-[2.5rem_9rem_1fr_8rem] lg:gap-x-6 lg:py-7">
                <span
                  aria-hidden="true"
                  className="pt-0.5 font-mono text-[11px] text-signal tabular-nums"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="hidden font-mono text-[11px] leading-relaxed lg:block">
                  <p className="text-signal">{article.category}</p>
                  <time
                    dateTime={article.publishedAt}
                    className="mt-1 block text-muted tabular-nums"
                  >
                    {formatDate(article.publishedAt)}
                  </time>
                </div>

                <div className="min-w-0">
                  <h3 className="text-[1.25rem] font-semibold leading-[1.2] tracking-[-0.028em] text-balance lg:text-[1.45rem]">
                    <Link
                      href={`/articulos/${article.slug}`}
                      className="transition-colors duration-200 group-hover:text-signal"
                    >
                      {article.title}
                    </Link>
                  </h3>

                  <p className="mt-2 line-clamp-2 max-w-2xl text-[13px] leading-[1.6] text-muted text-pretty">
                    {article.excerpt}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-muted lg:hidden">
                    <span className="text-signal">{article.category}</span>
                    <span aria-hidden="true" className="h-2.5 w-px bg-line" />
                    <time
                      dateTime={article.publishedAt}
                      className="tabular-nums"
                    >
                      {formatDate(article.publishedAt)}
                    </time>
                    <span>{article.readingTimeMinutes} min</span>
                  </div>
                </div>

                <div className="hidden flex-col items-end gap-1 font-mono text-[11px] lg:flex">
                  <span className="text-ink">
                    {article.readingTimeMinutes} min
                  </span>
                  <span className="max-w-32 truncate text-right text-muted">
                    {article.author}
                  </span>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
