// biome-ignore-all lint/security/noDangerouslySetInnerHtml: el HTML es propio, estático y normalizado desde el feed de Blogger.

import { Community } from "@/components/editorial/Community";
import { Footer } from "@/components/editorial/Footer";
import { Header } from "@/components/editorial/Header";
import { RelatedArticles } from "@/components/editorial/RelatedArticles";
import type { Article } from "@/data/mock-articles";
import {
  articles,
  edition,
  formatDate,
  formatLongDate,
} from "@/data/mock-articles";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}

function getRelatedArticles(article: Article): Article[] {
  const rest = articles.filter((candidate) => candidate.slug !== article.slug);
  const sameCategory = rest.filter(
    (candidate) => candidate.category === article.category,
  );
  const otherCategories = rest.filter(
    (candidate) => candidate.category !== article.category,
  );

  return [...sameCategory, ...otherCategories].slice(0, 3);
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) {
    return { title: "Artículo no encontrado" };
  }

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      publishedTime: article.publishedAt,
      authors: [article.author],
      images: [{ url: article.coverImage, alt: article.coverImageAlt }],
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = getRelatedArticles(article);

  return (
    <>
      <a href="#contenido" className="skip-link">
        Saltar al contenido
      </a>

      <Header edition={edition} current="articulo" />

      <main id="contenido" className="flex-1">
        <div className="border-b border-line">
          <nav aria-label="Navegación de regreso" className="shell">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center gap-2 font-mono text-[11px] text-muted transition-colors duration-200 hover:text-signal"
            >
              <span aria-hidden="true">←</span>
              Volver a la portada
            </Link>
          </nav>
        </div>

        <article>
          <header className="shell py-10 lg:py-16">
            <div className="grid gap-y-8 lg:grid-cols-12 lg:gap-x-8">
              <div className="lg:col-span-9">
                <p className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px]">
                  <span className="flex items-center gap-2 text-signal">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 bg-signal"
                    />
                    {article.category}
                  </span>
                  <span aria-hidden="true" className="h-3 w-px bg-line" />
                  <time
                    dateTime={article.publishedAt}
                    className="text-muted tabular-nums"
                  >
                    {formatDate(article.publishedAt)}
                  </time>
                  <span aria-hidden="true" className="h-3 w-px bg-line" />
                  <span className="text-muted">
                    {article.readingTimeMinutes} min de lectura
                  </span>
                </p>

                <h1 className="mt-6 text-[clamp(2.15rem,4.2vw,3.6rem)] font-bold leading-[1.02] tracking-[-0.048em] text-balance">
                  {article.title}
                </h1>

                <p className="mt-6 max-w-[56ch] text-[1.125rem] leading-[1.6] text-muted text-pretty">
                  {article.excerpt}
                </p>
              </div>

              <div className="lg:col-span-3 lg:col-start-10 lg:self-end lg:border-l lg:border-line lg:pl-6">
                <p className="font-mono text-[11px] text-muted">Escrito por</p>
                <p className="mt-1 text-[15px] font-semibold text-ink">
                  {article.author}
                </p>
              </div>
            </div>
          </header>

          <figure className="shell">
            <Image
              src={article.coverImage}
              alt={article.coverImageAlt}
              width={article.coverImageWidth}
              height={article.coverImageHeight}
              sizes="(min-width: 1344px) 1264px, 100vw"
              preload
              fetchPriority="high"
              className="h-auto w-full border border-line bg-wash"
            />
          </figure>

          <div className="shell pb-10 pt-10 lg:pt-14">
            <div className="grid gap-y-10 lg:grid-cols-12 lg:gap-x-8">
              <aside
                aria-label="Ficha del artículo"
                className="hidden lg:col-span-3 lg:block"
              >
                <div className="lg:sticky lg:top-10">
                  <p className="font-mono text-[11px] text-muted">Ficha</p>

                  <dl className="mt-4 border-t border-line pt-4 font-mono text-[11px]">
                    <dt className="text-muted">Autor</dt>
                    <dd className="mt-1 text-[12px] text-ink">
                      {article.author}
                    </dd>

                    <div className="mt-4">
                      <dt className="text-muted">Publicado</dt>
                      <dd className="mt-1 text-[12px] leading-relaxed text-ink">
                        <time dateTime={article.publishedAt}>
                          {formatLongDate(article.publishedAt)}
                        </time>
                      </dd>
                    </div>

                    <div className="mt-4">
                      <dt className="text-muted">Lectura</dt>
                      <dd className="mt-1 text-[12px] text-ink tabular-nums">
                        {article.readingTimeMinutes} minutos
                      </dd>
                    </div>
                  </dl>

                  <a
                    href={article.originalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex min-h-9 items-center border-b border-line pb-0.5 text-[11px] font-medium text-signal transition-colors duration-200 hover:border-signal"
                  >
                    Entrada original
                    <span className="sr-only">
                      {" "}
                      (se abre en una pestaña nueva)
                    </span>
                  </a>
                </div>
              </aside>

              <div className="min-w-0 lg:col-span-8 lg:col-start-5">
                {article.pullQuote ? (
                  <blockquote className="mb-10 max-w-[60ch] border-l-2 border-signal pl-5 sm:pl-6">
                    <p className="text-[1.3rem] font-medium leading-[1.4] tracking-[-0.02em] text-balance">
                      “{article.pullQuote}”
                    </p>
                    <p className="mt-3 font-mono text-[11px] text-muted">
                      {article.author}
                    </p>
                  </blockquote>
                ) : null}

                {/* HTML propio, normalizado desde el feed de Blogger. */}
                <div
                  className="article-body max-w-[68ch]"
                  dangerouslySetInnerHTML={{ __html: article.content }}
                />

                <footer className="mt-12 max-w-[68ch] border-t border-line pt-5">
                  {article.tags && article.tags.length > 0 ? (
                    <p className="font-mono text-[11px] leading-relaxed text-muted">
                      Temas:{" "}
                      <span className="text-ink">
                        {article.tags.join(", ")}
                      </span>
                    </p>
                  ) : null}

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
                    <p className="font-mono text-[11px] text-muted">
                      Publicado en Blogger el {formatDate(article.publishedAt)}
                    </p>
                    <a
                      href={article.originalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-9 items-center border-b border-line text-[12px] font-medium text-ink transition-colors duration-200 hover:border-signal hover:text-signal"
                    >
                      Ver la entrada original
                      <span className="sr-only">
                        {" "}
                        (se abre en una pestaña nueva)
                      </span>
                    </a>
                  </div>
                </footer>
              </div>
            </div>
          </div>
        </article>

        <div className="shell pb-20">
          <RelatedArticles items={relatedArticles} />
          <Community />
        </div>
      </main>

      <Footer />
    </>
  );
}
