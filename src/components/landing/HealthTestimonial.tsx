import Reveal from '../ui/Reveal';

interface TestimonialItem {
    name: string;
    text: string;
    role: string;
    location: string;
}

// TODO: reemplazar por testimonios reales con autorización escrita del cliente (Ley 1581).
const featured: TestimonialItem = {
    name: 'Dr. Carlos Mendoza',
    text: 'Desde que trabajamos con ellos, la calidad de los insumos médicos ha superado nuestras expectativas. Su seriedad y compromiso con los plazos de entrega nos da tranquilidad para enfocarnos en lo que realmente importa: nuestros pacientes.',
    role: 'Director Médico',
    location: 'Clínica Santa María, Cali',
};

const others: TestimonialItem[] = [
    {
        name: 'Farmacia San José',
        text: 'La variedad de productos farmacéuticos y el servicio personalizado que ofrecen es incomparable. Llevamos más de 5 años trabajando juntos.',
        role: 'Gerente',
        location: 'Tuluá, Valle',
    },
    {
        name: 'Dra. Patricia Ruiz',
        text: 'Excelente atención y asesoría. Encontré exactamente el equipo quirúrgico que necesitaba para mi consultorio, con garantía y respaldo total.',
        role: 'Cirujana General',
        location: 'Palmira, Valle',
    },
    {
        name: 'Veterinaria El Refugio',
        text: 'Encontrar proveedores serios de insumos veterinarios no es fácil. Con ellos tenemos la certeza de recibir productos originales y en perfecto estado.',
        role: 'Médica Veterinaria',
        location: 'Jamundí, Valle',
    },
];

const initials = (name: string) =>
    name
        .replace(/^(Dr|Dra)\.\s*/, '')
        .split(' ')
        .slice(0, 2)
        .map((w) => w[0])
        .join('');

const Author = ({ t, large = false }: { t: TestimonialItem; large?: boolean }) => (
    <div className="flex items-center gap-3">
        <span
            aria-hidden
            className={`flex shrink-0 items-center justify-center rounded-full bg-[#D4741C]/20 font-poppins font-semibold text-[#F0A35E] ${large ? 'h-12 w-12 text-base' : 'h-9 w-9 text-xs'}`}
        >
            {initials(t.name)}
        </span>
        <div className="leading-tight">
            <p className={`font-semibold text-white ${large ? 'text-base' : 'text-sm'}`}>{t.name}</p>
            <p className="text-sm text-white/60">
                {t.role} · {t.location}
            </p>
        </div>
    </div>
);

export default function HealthTestimonials() {
    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-[#561A16] via-[#6B2118] to-[#561A16] py-20 md:py-32">
            {/* Glows de fondo */}
            <div className="pointer-events-none absolute inset-0 opacity-10" aria-hidden>
                <div className="absolute top-20 right-10 h-72 w-72 rounded-full bg-[#D4741C] blur-3xl motion-safe:animate-pulse" />
                <div className="absolute bottom-10 left-10 h-96 w-96 rounded-full bg-[#C6441C] blur-3xl motion-safe:animate-pulse" style={{ animationDelay: '1.5s' }} />
            </div>

            <div className="relative mx-auto max-w-6xl px-6 md:px-8">
                <Reveal className="mb-14 max-w-2xl md:mb-20">
                    <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-[#D4741C]">
                        Testimonios
                    </p>
                    <h2 className="font-poppins text-3xl font-semibold leading-tight tracking-tight text-white md:text-5xl">
                        Lo que dicen quienes trabajan con nosotros
                    </h2>
                </Reveal>

                <div className="grid gap-14 md:grid-cols-[1.4fr_1fr] md:gap-20">
                    {/* Cita principal */}
                    <Reveal as="figure" className="relative">
                        <span
                            aria-hidden
                            className="absolute -top-10 -left-2 font-poppins text-8xl leading-none text-[#D4741C]/60 select-none"
                        >
                            “
                        </span>
                        <blockquote className="relative font-poppins text-2xl font-medium leading-snug text-white md:text-3xl">
                            {featured.text}
                        </blockquote>
                        <figcaption className="mt-8">
                            <Author t={featured} large />
                        </figcaption>
                    </Reveal>

                    {/* Citas secundarias */}
                    <ul className="divide-y divide-white/10 border-t border-white/10 md:border-t-0">
                        {others.map((t, i) => (
                            <Reveal as="li" key={t.name} delay={0.08 * (i + 1)} className="py-7 first:pt-7 md:first:pt-0">
                                <figure>
                                    <blockquote className="mb-4 text-base leading-relaxed text-white/80">
                                        “{t.text}”
                                    </blockquote>
                                    <figcaption>
                                        <Author t={t} />
                                    </figcaption>
                                </figure>
                            </Reveal>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
