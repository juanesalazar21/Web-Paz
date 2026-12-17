'use client';
import React, { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { EASE_OUT } from './ui/Reveal';

const NAV_LINKS = [
  { href: '/', label: 'Inicio' },
  { href: '/about', label: 'Sobre Nosotros' },
  { href: '/products', label: 'Productos' },
  { href: '/services', label: 'Servicios' },
  { href: '/PQRS', label: 'PQRS' },
  { href: '/etic', label: 'Línea Ética' },
  { href: '/trabaja-con-nosotros', label: 'Trabaja con Nosotros' },
];

const isActive = (pathname: string, href: string) =>
  href === '/' ? pathname === '/' : pathname.startsWith(href);

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);
  const pathname = usePathname();

  // Oculta la barra al bajar y la muestra al subir (solo cambia estado si cambia la dirección)
  useEffect(() => {
    const controlNavbar = () => {
      const y = window.scrollY;
      const next = y < 100 || y < lastScrollY.current;
      setIsVisible((prev) => (prev === next ? prev : next));
      lastScrollY.current = y;
    };
    window.addEventListener('scroll', controlNavbar, { passive: true });
    return () => window.removeEventListener('scroll', controlNavbar);
  }, []);

  // Cierra el menú móvil al navegar
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const menuVariants: Variants = {
    closed: { opacity: 0, height: 0, transition: { duration: 0.2, ease: EASE_OUT, when: 'afterChildren' } },
    open: { opacity: 1, height: 'auto', transition: { duration: 0.2, ease: EASE_OUT, when: 'beforeChildren', staggerChildren: 0.04 } },
  };

  const itemVariants: Variants = {
    closed: { opacity: 0, y: 8, transition: { duration: 0.15 } },
    open: { opacity: 1, y: 0, transition: { duration: 0.2, ease: EASE_OUT } },
  };

  return (
    <motion.nav
      initial={false}
      animate={{ y: isVisible || isOpen ? 0 : '-100%' }}
      transition={{ duration: 0.2, ease: EASE_OUT }}
      className="bg-gradient-to-l from-[#561A16] via-[#C6441C] to-white shadow-md fixed w-full z-50"
      aria-label="Navegación principal"
    >
      <div className="container px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 flex items-center" aria-label="Colombo Farmacéutica - Inicio">
            <Image src="/assets/logohorizontal.png" alt="Colombo Farmacéutica" width={150} height={60} priority />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-4 xl:space-x-7 font-open text-sm xl:text-base">
            {NAV_LINKS.map(({ href, label }) => {
              const active = isActive(pathname, href);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  className={`whitespace-nowrap rounded-sm px-2 xl:px-3 py-2 font-medium text-white transition-colors duration-150 hover:text-white/70 focus-visible:outline-2 focus-visible:outline-white ${active ? 'underline decoration-2 underline-offset-8' : ''}`}
                >
                  {label}
                </Link>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              type="button"
              onClick={() => setIsOpen((o) => !o)}
              aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              className="inline-flex items-center justify-center p-2 rounded-md text-white transition-colors duration-150 hover:text-white/70 focus-visible:outline-2 focus-visible:outline-white"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isOpen ? 'close' : 'menu'}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.15, ease: EASE_OUT }}
                  className="block"
                >
                  {isOpen ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            className="lg:hidden overflow-hidden"
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
          >
            <div className="px-4 pt-3 pb-5 space-y-1 bg-gradient-to-br from-white via-white to-[#D4741C] shadow-2xl border-t border-white/20">
              {NAV_LINKS.map(({ href, label }) => {
                const active = isActive(pathname, href);
                return (
                  <motion.div key={href} variants={itemVariants}>
                    <Link
                      href={href}
                      aria-current={active ? 'page' : undefined}
                      className={`block px-4 py-2.5 rounded-xl text-base font-semibold transition-colors duration-150 hover:text-[#C6441C] hover:bg-white/60 ${active ? 'bg-white/70 text-[#C6441C]' : 'text-[#561A16]'}`}
                    >
                      {label}
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
