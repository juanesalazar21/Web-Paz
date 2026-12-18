"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SgsSeal from "./SgsSeal";
import { SGS_DIRECTORY_URL, SGS_STANDARD } from "@/constants/certificacion";
import { EASE_OUT } from "../ui/Reveal";

/**
 * Sello SGS flotante (abajo a la izquierda, lejos del botón de la mascota).
 * En reposo muestra solo el sello con su número sobre placa blanca; al pasar el
 * mouse o con foco de teclado se expande con la norma y el enlace a SGS.
 * Siempre visible, salvo cuando el footer está en pantalla (ahí ya está el sello)
 * o cuando un sello marcado con data-sgs-avoid cae en la franja inferior donde va
 * el flotante (pasa con el sello del hero en teléfonos de pantalla baja).
 */
export default function SgsFloatingSeal() {
  const [footerVisible, setFooterVisible] = useState(false);
  const [sealBelow, setSealBelow] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;
    const io = new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting));
    io.observe(footer);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const targets = document.querySelectorAll("[data-sgs-avoid]");
    if (!targets.length) return;
    // Solo cuenta la franja inferior de 140 px, donde se ubica el sello flotante.
    const band = Math.max(0, window.innerHeight - 140);
    const io = new IntersectionObserver(
      (entries) => setSealBelow(entries.some((e) => e.isIntersecting)),
      { rootMargin: `-${band}px 0px 0px 0px` }
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  const visible = !footerVisible && !sealBelow;

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={SGS_DIRECTORY_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Sistema de Gestión de Calidad certificado ${SGS_STANDARD} por SGS. Verificar en el directorio de SGS`}
          className="group fixed bottom-6 left-4 z-40 flex items-center rounded-xl bg-white p-2 shadow-lg shadow-black/15 ring-1 ring-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6441C] md:left-6"
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.2, ease: EASE_OUT }}
        >
          <SgsSeal width={64} linked={false} className="shrink-0" />
          <span
            aria-hidden
            className="max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-[max-width,opacity] duration-200 ease-out group-hover:max-w-[15rem] group-hover:opacity-100 group-focus-visible:max-w-[15rem] group-focus-visible:opacity-100 motion-reduce:transition-none"
          >
            <span className="block pl-3 pr-2 text-[#561A16]">
              <span className="block text-sm font-semibold">Certificado {SGS_STANDARD}</span>
              <span className="mt-0.5 flex items-center gap-1 text-xs font-medium text-[#C6441C]">
                Verificar en SGS
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </span>
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
