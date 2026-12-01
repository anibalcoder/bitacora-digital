import Link from "next/link";

const footerLinks = [
  { label: "Portada", href: "/#portada" },
  { label: "Lo último", href: "/#reciente" },
  { label: "Selección", href: "/#seleccion" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="shell py-14 lg:py-20">
        <div className="flex justify-between items-center gap-12 flex-wrap">
          <div>
            <Link
              href="/"
              aria-label="Bitácora Digital, ir a la portada"
              className="inline-flex items-baseline gap-2"
            >
              <span className="text-[1.4rem] font-bold leading-none tracking-[-0.055em]">
                Bitácora
              </span>
              <span className="font-mono text-[11px] font-medium tracking-[0.04em] text-signal">
                digital
              </span>
            </Link>

            <p className="mt-6 max-w-lg text-[1.9rem] font-semibold leading-[1.08] tracking-[-0.04em] text-balance sm:text-[2.4rem]">
              Tecnología, con la calma de una buena lectura.
            </p>
            <p className="mt-5 max-w-md text-[13px] leading-[1.65] text-muted text-pretty">
              Notas, reportajes y herramientas para entender cómo cambia el
              oficio de construir software.
            </p>
          </div>

          <nav aria-label="Secciones del sitio">
            <h2 className="font-mono text-[11px] text-muted">Esta edición</h2>
            <ul className="mt-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-9 items-center text-[13px] text-ink transition-colors duration-200 hover:text-signal"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-line pt-5 font-mono text-[11px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Bitácora Digital</p>
          <Link
            href="/"
            className="inline-flex min-h-9 items-center text-ink underline decoration-line underline-offset-4 transition-colors duration-200 hover:decoration-signal"
          >
            Volver a la portada
          </Link>
        </div>
      </div>
    </footer>
  );
}
