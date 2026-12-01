import { ArticleCard } from "@/components/editorial/ArticleCard";
import { FeaturedList } from "@/components/editorial/FeaturedList";
import { Footer } from "@/components/editorial/Footer";
import { Header } from "@/components/editorial/Header";
import { HeroArticle } from "@/components/editorial/HeroArticle";
import { Sidebar } from "@/components/editorial/Sidebar";
import {
  edition,
  formatDate,
  latestArticles,
  leadArticle,
  selectionArticles,
  topics,
  topStories,
} from "@/data/mock-articles";

export default function Home() {
  return (
    <>
      <a href="#contenido" className="skip-link">
        Saltar al contenido
      </a>

      <Header edition={edition} />

      <main id="contenido" className="flex-1">
        <HeroArticle article={leadArticle} />

        <section
          id="reciente"
          aria-labelledby="reciente-title"
          className="shell py-16 lg:py-20"
        >
          <div className="flex items-end justify-between gap-6">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-6 w-1 bg-signal" />
              <h2 id="reciente-title" className="heading-section">
                Lo último
              </h2>
            </div>
            <p className="hidden font-mono text-[11px] text-muted tabular-nums sm:block">
              Actualizado el {formatDate(edition.publishedAt)}
            </p>
          </div>

          <div aria-hidden="true" className="mt-6 h-px w-full bg-line" />

          <div className="mt-10 grid gap-y-14 lg:grid-cols-12 lg:gap-x-10">
            <div className="grid content-start gap-x-8 gap-y-12 sm:grid-cols-2 lg:col-span-8">
              {latestArticles.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>

            <div className="lg:col-span-4 lg:border-l lg:border-line lg:pl-10">
              <Sidebar stories={topStories} topics={topics} />
            </div>
          </div>
        </section>

        <FeaturedList articles={selectionArticles} />
      </main>

      <Footer />
    </>
  );
}
