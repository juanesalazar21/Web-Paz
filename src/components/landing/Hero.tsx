import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SgsSeal from "../certificacion/SgsSeal";

export default function Hero() {
  return (
    <div className="relative w-full h-[700px] md:h-[750px] overflow-hidden">
      {/* Fondo: imagen normal en móvil; parallax nativo (bg-fixed) solo en escritorio */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src="/assets/hero.jpg"
          alt=""
          fetchPriority="high"
          className="block md:hidden w-full h-full object-cover"
        />
        <div
          className="hidden md:block w-full h-full bg-cover bg-center bg-no-repeat bg-fixed"
          style={{ backgroundImage: "url('/assets/hero.jpg')" }}
        />
      </div>

      {/* Capa oscura con degradado para legibilidad */}
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/60 via-black/40 to-black/10" />

      {/* Contenido */}
      <div className="relative z-20 flex flex-col justify-center text-white w-full h-full px-6 md:px-12 lg:px-20">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-[#F0A35E]">
            Colombo Farmacéutica S.A.S
          </p>
          <h1 className="font-poppins text-4xl md:text-6xl font-semibold tracking-tight leading-[1.05] text-white mb-5 md:mb-6">
            <span className="text-[#F0A35E]">Calidad</span> en productos y servicios
          </h1>
          <p className="max-w-2xl text-base md:text-xl font-open text-white/85 mb-8 md:mb-10">
            Distribución mayorista de productos farmacéuticos, médicos y hospitalarios para
            entidades de salud y droguerías, con un sistema de gestión de calidad certificado ISO 9001:2015.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
            <Link
              href="/products"
              className="inline-flex items-center justify-center rounded-lg bg-[#D4741C] px-6 py-3 md:px-8 font-poppins font-medium text-white text-sm md:text-base transition-[background-color,transform] duration-150 ease-out hover:bg-[#C6441C] active:scale-[0.97]"
            >
              Conoce nuestros productos
              <ArrowRight className="ml-2 h-4 w-4 md:h-5 md:w-5" />
            </Link>
            <a
              href="https://wa.me/573173543906"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg border border-white/40 px-6 py-3 md:px-8 font-poppins font-medium text-white text-sm md:text-base transition-[background-color,border-color,transform] duration-150 ease-out hover:border-white hover:bg-white/10 active:scale-[0.97]"
            >
              Contactar a un especialista
            </a>
          </div>

          {/* Sello SGS en blanco (una sola tinta, fondo transparente) sobre la foto */}
          <div data-sgs-avoid className="mt-8 flex items-center gap-4 md:mt-10">
            <SgsSeal width={80} variant="white" className="shrink-0" />
            <p className="max-w-[13rem] text-xs leading-snug text-white/80 md:text-sm">
              <span className="block font-semibold text-white">Sistema de Gestión de Calidad</span>
              Certificado ISO 9001:2015 por SGS
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
