import Reveal from '../ui/Reveal';

const Vision = () => {

  return (
    <section
      id="vision-section"
      className="w-full min-h-screen bg-[#D4741C] flex items-center justify-center p-6 sm:p-10 overflow-hidden"
    >
      <div className="w-full max-w-7xl rounded-xl shadow-xl overflow-hidden">
        <div className="flex flex-col md:flex-row">
          {/* Left Image Section */}
          <div className="w-full md:w-1/2 h-80 md:h-auto relative order-2 md:order-1">
            {/* Mobile Image */}
            <img
              src="/assets/img-oficinas.jpg"
              alt="Oficinas Colombo Farmacéutica"
              className="object-cover w-full h-full md:hidden"
            />

            {/* Desktop Background Image with fixed attachment */}
            <div
              className="absolute inset-0 bg-no-repeat bg-center bg-cover hidden md:block"
              style={{
                backgroundImage: `url('/assets/img-oficinas.jpg')`,
                backgroundAttachment: 'fixed',
                backgroundSize: 'contain',
                backgroundPosition: 'center left'
              }}
              aria-hidden="true"
            />
          </div>

          {/* Right Content Section */}
          <div className="w-full md:w-1/2 flex items-center justify-center bg-white py-10 px-4 sm:px-8 lg:px-12 order-1 md:order-2">
            <div className="w-full max-w-lg">
              <Reveal className="border-l-4 border-[#C6441C] pl-4 mb-6">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#C6441C]">
                  Colombo Farmacéutica S.A.S
                </p>
                <h2 className="mt-2 font-poppins text-3xl sm:text-4xl font-semibold tracking-tight text-[#561A16]">
                  Visión
                </h2>
              </Reveal>

              <Reveal delay={0.08} className="text-[#561A16] text-base sm:text-lg leading-relaxed">
                <p>
                  Para el año 2030, Colombo
                  Farmacéutica S.A.S. será reconocida a
                  nivel nacional e internacional como
                  una organización líder en la
                  importación, exportación,
                  comercialización y distribución de
                  medicamentos, dispositivos médicos,
                  cosméticos, productos de aseo, higiene
                  y limpieza, destinados al consumo y uso
                  humano y veterinario, destacada por su
                  compromiso con la calidad, la
                  innovación, la eficiencia operativa y la
                  responsabilidad social, garantizando la
                  satisfacción de nuestros grupos de
                  interés y el cumplimiento de los más
                  altos estándares del sector salud.

                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Vision;