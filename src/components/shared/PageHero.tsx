import type { ReactNode } from "react";

interface PageHeroProps {
  title: string;
  description?: ReactNode;
  eyebrow?: string;
}

/**
 * Encabezado común de las páginas internas.
 * Fondo con la trama de marca: parallax nativo (bg-fixed) en escritorio e imagen
 * estática en móvil. Sin listeners de scroll, así no re-renderiza la página.
 */
export default function PageHero({ title, description, eyebrow = "Colombo Farmacéutica" }: PageHeroProps) {
  return (
    <header className="relative overflow-hidden pt-16">
      <div className="absolute inset-0" aria-hidden>
        <img
          src="/assets/trama1.png"
          alt=""
          className="block h-full w-full object-cover opacity-60 md:hidden"
        />
        <div
          className="hidden h-full w-full bg-cover bg-center bg-no-repeat bg-fixed opacity-50 md:block"
          style={{ backgroundImage: "url('/assets/trama1.png')" }}
        />
      </div>

      {/* Overlay con degradado de marca */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/90 to-[#D4741C]/50" aria-hidden />

      <div className="relative mx-auto flex min-h-[50vh] max-w-4xl flex-col items-center justify-center px-6 py-20 text-center">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-[#C6441C]">{eyebrow}</p>
        <h1 className="text-balance font-poppins text-4xl font-semibold tracking-tight text-[#561A16] md:text-6xl">
          {title}
        </h1>
        {description && (
          <p className="mt-6 max-w-3xl text-pretty font-open text-base leading-relaxed text-[#561A16]/85 md:text-lg">
            {description}
          </p>
        )}
      </div>
    </header>
  );
}
