import type { Article, Topic } from "@/data/mock-articles";
import { Community } from "./Community";

interface SidebarProps {
  stories?: Article[];
  topics: Topic[];
}

export function Sidebar({ topics }: SidebarProps) {
  return (
    <aside aria-label="Contexto de la edición" className="space-y-10">
      <Community variant="sidebar" />

      {/* <section aria-labelledby="sidebar-portada">
        <h2
          id="sidebar-portada"
          className="flex items-center gap-2 font-mono text-[11px] font-medium text-signal"
        >
          <span aria-hidden="true" className="h-1 w-1 bg-signal" />
          En portada
        </h2>

        <ol className="mt-4">
          {stories.map((article, index) => (
            <li
              key={article.slug}
              className="border-t border-line py-4 first:border-t-0 first:pt-0"
            >
              <Link
                href={`/articulos/${article.slug}`}
                className="group grid min-w-0 grid-cols-[2rem_1fr] gap-3"
              >
                <span
                  aria-hidden="true"
                  className="pt-0.5 font-mono text-[11px] text-muted tabular-nums"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-[11px] text-muted">
                    {article.category}
                  </span>
                  <span className="mt-1.5 block text-[15px] font-semibold leading-[1.35] tracking-[-0.015em] text-balance transition-colors duration-200 group-hover:text-signal">
                    {article.title}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section> */}

      <section id="temas" aria-labelledby="sidebar-temas">
        <h2
          id="sidebar-temas"
          className="flex items-center gap-2 font-mono text-[11px] font-medium text-signal"
        >
          <span aria-hidden="true" className="h-1 w-1 bg-signal" />
          Temas
        </h2>

        <ul className="mt-4">
          {topics.map((topic) => (
            <li
              key={topic.category}
              className="flex items-baseline justify-between gap-4 border-t border-line py-2.5 first:border-t-0"
            >
              <span className="text-[13px] text-ink">{topic.category}</span>
              <span className="font-mono text-[11px] text-muted tabular-nums">
                {topic.count}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="sidebar-sobre">
        <h2
          id="sidebar-sobre"
          className="flex items-center gap-2 font-mono text-[11px] font-medium text-signal"
        >
          <span aria-hidden="true" className="h-1 w-1 bg-signal" />
          Sobre la bitácora
        </h2>

        <p className="mt-4 text-[13px] leading-[1.65] text-muted text-pretty">
          Un cuaderno independiente sobre las herramientas, los lenguajes y las
          decisiones que redefinen la forma de construir software.
        </p>
        <p className="mt-3 font-mono text-[11px] text-muted">
          Publicado desde Lima, Perú.
        </p>

        {/* <a
          href="#colofon"
          className="mt-4 inline-flex min-h-9 items-center border-b border-line pb-0.5 text-[12px] font-medium text-signal transition-colors duration-200 hover:border-signal"
        >
          Leer el colofón
        </a> */}
      </section>
    </aside>
  );
}
