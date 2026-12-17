/**
 * Datos del Sello de Certificación de Sistema de Gestión de SGS.
 *
 * Reglas del manual "Directrices de uso del Sello de Certificación de SGS" (MK-P-01 V2):
 * - El sello SIEMPRE va acompañado del número de certificado (debajo del sello,
 *   fuente Arial, color negro, alineado a la izquierda).
 * - No alterar, distorsionar, recolorear ni recortar el sello.
 * - Tamaño mínimo digital: 40 px de ancho.
 * - Versión a color solo sobre fondo blanco. Sobre color sólido: versión blanca,
 *   gris 20 % o negra.
 * - Opcional: enlazar al directorio de clientes certificados de SGS.
 * - Antes de publicar, SGS debe aprobar por escrito el ejemplo de uso.
 */

// TODO: reemplazar por el número real que aparece en el certificado emitido por SGS.
export const SGS_CERTIFICATE_NUMBER = "CO XX/XXXXX";

export const SGS_STANDARD = "ISO 9001";

export const SGS_DIRECTORY_URL =
  "https://www.sgs.com/en/certified-clients-and-products/certified-client-directory";

export const SGS_SEAL_SRC = {
  color: "/assets/certificaciones/sgs-iso9001-color.svg",
  black: "/assets/certificaciones/sgs-iso9001-black.svg",
  white: "/assets/certificaciones/sgs-iso9001-white.svg",
} as const;

/** Proporción ancho/alto del sello recortado (viewBox 438.04 × 428.12). */
export const SGS_SEAL_RATIO = 438.04 / 428.12;

/** Ancho mínimo permitido en pantalla según el manual. */
export const SGS_SEAL_MIN_WIDTH = 40;
