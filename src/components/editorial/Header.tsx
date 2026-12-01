import type { Edition } from "@/data/mock-articles";
import { formatLongDate } from "@/data/mock-articles";
import Link from "next/link";

type CurrentPage = "portada" | "articulo";

const navigation = [
  { label: "Portada", href: "/", key: "portada" },
  { label: "Lo último", href: "/#reciente", key: "reciente" },
  { label: "Selección", href: "/#seleccion", key: "seleccion" },
] as const;

export function Header({
  edition,
  current = "portada",
}: {
  edition: Edition;
  current?: CurrentPage;
}) {
  return (
    <header>
      <div aria-hidden="true" className="h-0.5 bg-signal" />

      <div className="border-b border-line">
        <div className="shell flex min-h-9 items-center justify-between gap-4 py-2 font-mono text-[11px] text-muted">
          <p className="min-w-0 truncate">
            <span className="sm:hidden">Blog de tecnología</span>
            <span className="hidden sm:inline">
              Blog independiente de tecnología
            </span>
          </p>
          <div className="flex shrink-0 items-center gap-3">
            <time
              dateTime={edition.publishedAt}
              className="hidden tabular-nums sm:inline"
            >
              {formatLongDate(edition.publishedAt)}
            </time>
            {/* <span
              aria-hidden="true"
              className="hidden h-3 w-px bg-line sm:block"
            />
            <span className="text-ink">Edición {edition.number}</span> */}
          </div>
        </div>
      </div>

      <div className="shell">
        <div className="flex flex-wrap items-center justify-between gap-x-8">
          <div className="flex h-14 items-center lg:h-20">
            <Link
              href="/"
              aria-label="Bitácora Digital, ir a la portada"
              className="inline-flex items-baseline gap-2"
            >
              <span className="text-[1.6rem] font-bold leading-none tracking-[-0.055em] sm:text-[1.9rem]">
                Bitácora
              </span>
              <span className="font-mono text-[11px] font-medium tracking-[0.04em] text-signal">
                digital
              </span>
            </Link>
          </div>

          <nav
            aria-label="Navegación principal"
            className="order-last w-full border-t border-line lg:order-0 lg:w-auto lg:border-0"
          >
            <ul className="flex items-center gap-4 sm:gap-7 lg:gap-8">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={item.key === current ? "page" : undefined}
                    className={`inline-flex min-h-11 items-center text-[12px] font-medium transition-colors duration-200 lg:text-[13px] ${
                      item.key === current
                        ? "text-ink"
                        : "text-muted hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
