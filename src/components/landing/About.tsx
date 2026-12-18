import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Reveal from '../ui/Reveal';

const About = () => {
  return (
    <section id="about-section" className="relative w-full py-24 md:py-32 text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-[1fr_1.4fr] md:gap-20 md:px-8">
        <Reveal>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-white/70">
            ¿Quiénes somos?
          </p>
          <h2 className="font-poppins text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
            Una empresa familiar vallecaucana al servicio de la salud
          </h2>
        </Reveal>

        <Reveal delay={0.08} className="space-y-6 text-lg leading-relaxed text-white/85 md:text-xl">
          <p>
            Con más de diez años en el sector salud, nos dedicamos al comercio al por mayor de
            productos farmacéuticos, medicinales, quirúrgicos, ortopédicos, hospitalarios,
            odontológicos, veterinarios, cosméticos y de aseo.
          </p>
          <p>
            Atendemos dos líneas de distribución —entidades prestadoras de salud y droguerías—
            en el Valle del Cauca, Antioquia, Quindío, Caldas y Risaralda.
          </p>
          <Link
            href="/about"
            className="group inline-flex items-center gap-2 pt-2 text-base font-semibold text-white underline-offset-4 hover:underline"
          >
            Conoce nuestra historia
            <ArrowRight className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
};

export default About;
