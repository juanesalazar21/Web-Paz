'use client';
import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Reveal from '../ui/Reveal';
import SgsSeal from '../certificacion/SgsSeal';
import { SGS_DIRECTORY_URL, SGS_STANDARD } from '@/constants/certificacion';

const format = (n: number) => n.toLocaleString('es-CO');

const AnimatedCounter = ({ end, prefix = '', suffix = '' }: { end: number; prefix?: string; suffix?: string }) => {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: '-80px' });
    const reduce = useReducedMotion();
    const [value, setValue] = useState(end);

    useEffect(() => {
        if (!inView || reduce) return;
        const duration = 900;
        const start = performance.now();
        let frame = 0;
        const tick = (now: number) => {
            const p = Math.min((now - start) / duration, 1);
            setValue(Math.round((1 - Math.pow(1 - p, 3)) * end));
            if (p < 1) frame = requestAnimationFrame(tick);
        };
        setValue(0);
        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [inView, reduce, end]);

    return (
        <span ref={ref} className="tabular-nums">
            {prefix}
            {format(value)}
            {suffix}
        </span>
    );
};

const metrics = [
    { value: 10000, label: 'Clientes atendidos', prefix: '+' },
    { value: 10, label: 'Años de experiencia', suffix: '+' },
    { value: 5000, label: 'Productos en catálogo', prefix: '+' },
];

export default function MetricsSection() {
    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-[#561A16] via-[#6B2118] to-[#561A16] py-24 md:py-32">
            {/* Glows de fondo */}
            <div className="pointer-events-none absolute inset-0 opacity-10" aria-hidden>
                <div className="absolute top-10 left-10 h-72 w-72 rounded-full bg-[#D4741C] blur-3xl motion-safe:animate-pulse" />
                <div className="absolute bottom-20 right-20 h-96 w-96 rounded-full bg-[#C6441C] blur-3xl motion-safe:animate-pulse" style={{ animationDelay: '1s' }} />
                <div className="absolute top-1/2 left-1/3 h-64 w-64 rounded-full bg-[#D4741C] blur-3xl motion-safe:animate-pulse" style={{ animationDelay: '2s' }} />
            </div>

            <div className="relative mx-auto max-w-6xl px-6 md:px-8">
                <Reveal className="mx-auto max-w-3xl text-center">
                    <h2 className="font-poppins text-3xl font-semibold leading-tight tracking-tight text-white md:text-5xl">
                        Más de una década cuidando vidas
                    </h2>
                    <p className="mt-5 text-lg leading-relaxed text-white/75">
                        Distribuimos productos de calidad para profesionales de la salud en el Valle del Cauca, Antioquia y el Eje Cafetero.
                    </p>
                </Reveal>

                <dl className="mt-16 grid grid-cols-1 divide-y divide-white/10 border-y border-white/10 md:mt-20 md:grid-cols-3 md:divide-x md:divide-y-0">
                    {metrics.map((m, i) => (
                        <Reveal key={m.label} delay={0.08 * i} className="flex flex-col-reverse items-center gap-2 px-6 py-10 text-center">
                            <dt className="text-base font-medium text-white/70">{m.label}</dt>
                            <dd className="font-poppins text-5xl font-semibold tracking-tight text-[#F0A35E] md:text-6xl">
                                <AnimatedCounter end={m.value} prefix={m.prefix} suffix={m.suffix} />
                            </dd>
                        </Reveal>
                    ))}
                </dl>

                {/* Certificación ISO 9001: el sello a color va sobre su placa blanca (manual SGS) */}
                <Reveal className="mx-auto mt-16 flex max-w-3xl flex-col items-center gap-6 text-center sm:flex-row sm:gap-8 sm:text-left md:mt-20">
                    <div className="shrink-0 rounded-xl bg-white p-3 shadow-lg shadow-black/20">
                        <SgsSeal width={96} />
                    </div>
                    <div>
                        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-[#D4741C]">
                            Calidad certificada
                        </p>
                        <p className="font-poppins text-xl font-medium leading-snug text-white md:text-2xl">
                            Nuestro Sistema de Gestión de Calidad está certificado bajo la norma {SGS_STANDARD} por SGS.
                        </p>
                        <a
                            href={SGS_DIRECTORY_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-white/70 underline-offset-4 transition-colors duration-150 hover:text-white hover:underline"
                        >
                            Verificar en el directorio de SGS
                            <ArrowUpRight className="h-4 w-4" aria-hidden />
                        </a>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
