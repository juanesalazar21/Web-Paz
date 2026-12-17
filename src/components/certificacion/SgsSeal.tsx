import Image from "next/image";
import { cn } from "@/lib/utils";
import {
  SGS_CERTIFICATE_NUMBER,
  SGS_DIRECTORY_URL,
  SGS_SEAL_MIN_WIDTH,
  SGS_SEAL_RATIO,
  SGS_SEAL_SRC,
  SGS_STANDARD,
} from "@/constants/certificacion";

interface SgsSealProps {
  /** Ancho del sello en px (mínimo 40 px según el manual de SGS). */
  width?: number;
  /** Enlaza el sello al directorio de clientes certificados de SGS. */
  linked?: boolean;
  /**
   * "color": policromía sobre fondo blanco (uso por defecto).
   * "white": versión a una sola tinta en blanco, fondo transparente, para fondos de
   * color o fotografía (manual SGS, apéndice 3). El número va en el mismo blanco.
   */
  variant?: "color" | "white";
  className?: string;
}

/**
 * Sello de Certificación ISO 9001 de SGS, tal como lo exige el manual MK-P-01 V2:
 * versión a color sobre fondo blanco, sin alteraciones y con el número de
 * certificado debajo en Arial negro alineado a la izquierda.
 */
export default function SgsSeal({ width = 96, linked = true, variant = "color", className }: SgsSealProps) {
  const isWhite = variant === "white";
  const w = Math.max(width, SGS_SEAL_MIN_WIDTH);
  const h = Math.round(w / SGS_SEAL_RATIO);
  // Número siempre al 10 % del ancho del sello: ocupa ~3/4 del ancho, como en el
  // arte de SGS. Para que se lea bien, usar el sello a 96 px o más.
  const fontSize = Math.round(w * 0.1 * 10) / 10;

  const seal = (
    <figure
      className={cn("inline-flex flex-col items-start", isWhite ? "bg-transparent" : "bg-white", className)}
      style={{ width: w }}
    >
      <Image
        src={isWhite ? SGS_SEAL_SRC.white : SGS_SEAL_SRC.color}
        alt={`Sello de certificación SGS ${SGS_STANDARD}`}
        width={w}
        height={h}
        unoptimized
        draggable={false}
        className="block select-none"
        style={{ width: w, height: h }}
      />
      <figcaption
        className={cn("mt-[0.35em] text-left leading-none", isWhite ? "text-white" : "text-black")}
        style={{ fontFamily: "Arial, Helvetica, sans-serif", fontSize }}
      >
        {SGS_CERTIFICATE_NUMBER}
      </figcaption>
    </figure>
  );

  if (!linked) return seal;

  return (
    <a
      href={SGS_DIRECTORY_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Verificar certificación ${SGS_STANDARD} en el directorio de clientes certificados de SGS`}
      className="inline-block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6441C]"
    >
      {seal}
    </a>
  );
}
