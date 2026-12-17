import Labs from '@/components/Labs';
import PageHero from "@/components/shared/PageHero";

export default function Page() {
  return (
    <div className="w-full relative">
      <PageHero
          title="Nuestros laboratorios"
          description="Conoce nuestros laboratorios, trabajamos con lo mejor de la industria de la salud y el bienestar. Nuestros productos son desarrollados con los mejores estándares de calidad y basados en la última investigación científica."
      />

      {/* Resto del contenido */}
      <div className="bg-gradient-to-br from-white via-white  to-[#D4741C]">
        <Labs />
      </div>
    </div>
  );
}