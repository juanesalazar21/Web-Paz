import { ArrowUpRight } from "lucide-react";
import SgsSeal from "@/components/certificacion/SgsSeal";
import { SGS_DIRECTORY_URL, SGS_STANDARD } from "@/constants/certificacion";

/**
 * Bloque de certificación ISO 9001 para la página principal.
 * El fondo es blanco porque el manual de SGS exige la versión a color sobre blanco.
 */
export default function CertificationSection() {
  return (
    <section className="bg-white py-16 md:py-24" aria-labelledby="certificacion-heading">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-[1fr_auto] md:gap-20 md:px-8">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-[#C6441C]">
            Calidad certificada
          </p>
          <h2
            id="certificacion-heading"
            className="font-poppins text-3xl font-bold leading-tight text-[#561A16] md:text-4xl"
          >
            Nuestro Sistema de Gestión de Calidad está certificado bajo la norma {SGS_STANDARD}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#561A16]/75 md:text-lg">
            La certificación otorgada por SGS respalda que nuestros procesos de comercialización y
            distribución de productos farmacéuticos y hospitalarios se gestionan bajo estándares
            internacionales, con seguimiento y mejora continua.
          </p>
          <a
            href={SGS_DIRECTORY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-[#C6441C] underline-offset-4 transition-colors hover:text-[#561A16] hover:underline"
          >
            Verificar en el directorio de clientes certificados de SGS
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        </div>

        <div className="justify-self-center rounded-2xl border border-[#561A16]/10 bg-white p-8 md:justify-self-end">
          <SgsSeal width={168} />
        </div>
      </div>
    </section>
  );
}
