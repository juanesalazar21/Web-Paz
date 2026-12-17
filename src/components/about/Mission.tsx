import Reveal from '../ui/Reveal';

const Mission = () => {

  return (
    <section
      id="mission-section"
      className="w-full min-h-screen bg-[#C6441C] flex items-center justify-center p-6 sm:p-10 overflow-hidden"
    >
      <div className="w-full max-w-7xl rounded-xl shadow-xl overflow-hidden">
        <div className="flex flex-col md:flex-row">
          {/* Left Content Section */}
          <div className="w-full md:w-1/2 flex items-center justify-center bg-white py-10 px-4 sm:px-8 lg:px-12">
            <div className="w-full max-w-lg">
              <Reveal className="border-l-4 border-[#C6441C] pl-4 mb-6">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#C6441C]">
                  Colombo Farmacéutica S.A.S
                </p>
                <h2 className="mt-2 font-poppins text-3xl sm:text-4xl font-semibold tracking-tight text-[#561A16]">
                  Misión
                </h2>
              </Reveal>

              <Reveal delay={0.08} className="text-[#561A16] text-base sm:text-lg leading-relaxed">
                <p>
                  Comercializar y distribuir medicamentos, dispositivos médicos,
                  cosméticos, productos de aseo, higiene y limpieza, destinados
                  al consumo y uso humano y veterinario, de manera segura y
                  eficiente. Comprometidos con la satisfacción de nuestros
                  clientes mediante el cumplimiento de los requisitos legales y
                  normativos. La mejora continua de nuestros procesos y la
                  excelencia en el servicio nos distingue de los demás. Contamos
                  con un equipo humano competente y comprometido con la calidad,
                  orientado al bienestar de la comunidad y al desarrollo
                  sostenible nacional e internacional.
                </p>
              </Reveal>
            </div>
          </div>

          {/* Right Image Section - Updated for mobile responsiveness */}
          <div className="w-full md:w-1/2 h-80 md:h-auto relative order-first md:order-last">
            {/* Mobile Image */}
            <img
              src="/assets/img-bodega.jpg"
              alt="Colombo Farmacéutica bodega"
              className="object-cover w-full h-full md:hidden"
            />

            {/* Desktop Background Image with fixed attachment */}
            <div
              className="absolute inset-0 bg-no-repeat bg-center bg-cover hidden md:block"
              style={{
                backgroundImage: `url("/assets/img-bodega.jpg")`,
                backgroundAttachment: "fixed",
                backgroundSize: "contain",
                backgroundPosition: "center right",
              }}
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Mission;
