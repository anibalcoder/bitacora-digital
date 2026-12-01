import Link from "next/link";
import type { Article } from "@/data/mock-articles";
import { formatDate } from "@/data/mock-articles";

export function HeroArticle({ article }: { article: Article }) {
  const articleHref = `/articulos/${article.slug}`;

  return (
    <section
      id="portada"
      aria-labelledby="hero-title"
      className="border-b border-line"
    >
      <div className="shell py-12 lg:py-20">
        <article className="grid grid-cols-1 gap-y-10 lg:grid-cols-12 lg:gap-x-8">
          <div className="min-w-0 lg:col-span-7">
            <p className="flex items-center gap-2.5 font-mono text-[11px]">
              <span aria-hidden="true" className="h-1.5 w-1.5 bg-signal" />
              <span className="text-signal">{article.category}</span>
            </p>

            <h1 id="hero-title" className="heading-xl mt-5">
              <Link
                href={articleHref}
                className="transition-colors duration-200 hover:text-signal"
              >
                {article.title}
              </Link>
            </h1>

            <p className="mt-6 max-w-[54ch] text-[1.0625rem] leading-[1.65] text-muted text-pretty">
              {article.excerpt}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-4">
              <span className="text-[12px] font-medium text-ink">
                Por {article.author}
              </span>
              <time
                dateTime={article.publishedAt}
                className="font-mono text-[11px] text-muted tabular-nums"
              >
                {formatDate(article.publishedAt)}
              </time>
              <span className="font-mono text-[11px] text-muted">
                {article.readingTimeMinutes} min de lectura
              </span>
            </div>

            <Link
              href={articleHref}
              className="mt-6 inline-flex min-h-11 items-center border-b border-signal pb-1 text-[13px] font-medium text-signal transition-colors duration-200 hover:border-ink hover:text-ink"
            >
              Leer el reportaje
            </Link>
          </div>

          {article.pullQuote ? (
            <div className="lg:col-span-4 lg:col-start-9 lg:mt-2">
              <aside
                aria-label="Nota al margen"
                className="bg-signal p-6 text-on-signal sm:p-8"
              >
                <p className="font-mono text-[11px] text-on-signal/75">
                  Al margen
                </p>

                <blockquote className="mt-5">
                  <p className="text-[1.35rem] font-medium leading-[1.35] tracking-[-0.02em] text-balance">
                    “{article.pullQuote}”
                  </p>
                </blockquote>

                <p className="mt-5 font-mono text-[11px] text-on-signal/75">
                  {article.author}, autor
                </p>

                {article.tags && article.tags.length > 0 ? (
                  <div className="mt-8 border-t border-on-signal/25 pt-5">
                    <p className="font-mono text-[11px] text-on-signal/75">
                      Temas del reportaje
                    </p>
                    <p className="mt-2 text-[12px] leading-relaxed text-on-signal/85">
                      {article.tags.join(", ")}
                    </p>
                  </div>
                ) : null}
              </aside>
            </div>
          ) : null}
        </article>
      </div>
    </section>
  );
}
