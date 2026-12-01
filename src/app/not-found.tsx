import { Footer } from "@/components/editorial/Footer";
import { Header } from "@/components/editorial/Header";
import { edition } from "@/data/mock-articles";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Página no encontrada",
};

export default function NotFound() {
  return (
    <>
      <a href="#contenido" className="skip-link">
        Saltar al contenido
      </a>

      <Header edition={edition} current="articulo" />

      <main id="contenido" className="flex-1">
        <div className="shell flex min-h-[60vh] flex-col justify-center py-20 lg:py-28">
          <p className="font-mono text-[11px] text-signal">Error 404</p>

          <h1 className="mt-5 max-w-[18ch] text-[clamp(2.1rem,4.2vw,3.6rem)] font-bold leading-[1.02] tracking-[-0.048em] text-balance">
            Esta página no está en la bitácora.
          </h1>

          <p className="mt-5 max-w-[52ch] text-[15px] leading-[1.65] text-muted text-pretty">
            Puede que el enlace haya cambiado o que la nota ya no esté
            publicada. Las entradas actuales siguen disponibles en la portada.
          </p>

          <Link
            href="/"
            className="mt-8 inline-flex min-h-11 w-fit items-center border-b border-signal pb-0.5 text-[13px] font-medium text-signal transition-colors duration-200 hover:border-ink hover:text-ink"
          >
            Volver a la portada
          </Link>
        </div>
      </main>

      <Footer />
    </>
  );
}
