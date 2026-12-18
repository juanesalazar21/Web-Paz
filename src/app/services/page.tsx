"use client";
import { useState } from "react";
import PageHero from "@/components/shared/PageHero";
import Reveal from "@/components/ui/Reveal";

export default function ServiciosAlternativo() {
  const [activeService, setActiveService] = useState(1);



  const servicios = [
    {
      id: 1,
      titulo: "Distribución de productos farmacéuticos",
      descripcion:
        "Garantizamos la entrega eficiente y segura de productos farmacéuticos a nivel nacional, cumpliendo con todas las normativas y cadenas de frío cuando sea necesario, colombo farmacéutica SAS cuenta con su propia flota vehicular, llegando de manera oportuna a cualquier lugar del país, nuestros conductores están completamente capacitados para resolver cualquier tipo de situación que pueda presentarse en el trayecto, cada vehículo cuenta con GPS en tiempo real para monitorear el tiempo estimado de entrega y cumplir a cabalidad la ruta programada.",
      icono: "/assets/image.png",
    },
    {
      id: 2,
      titulo: "Dispensación de medicamentos",
      descripcion:
        "Nuestro sistema de dispensación asegura la correcta entrega de medicamentos, con verificación de prescripciones y asesoramiento profesional, contamos con un equipo altamente capacitado para cumplir los requerimientos legales vigentes, dentro equipo se encuentra un químico farmacéutico y un regente que están en constante verificación de la ejecución de esta función, capacitando nuestros auxiliares de farmacia y demás personal encargado de llevar a cabo una tarea de tan alta responsabilidad.",
      icono: "/assets/estantes-2026.png",
    },
    {
      id: 3,
      titulo: "Comercialización de medicamentos",
      descripcion:
        "En colombo farmacéutica ofrecemos un amplio catálogo de medicamentos de las mejores marcas, con precios competitivos y garantía de originalidad pues nuestros aliados son laboratorios con reconocimiento a nivel mundial, lo que nos permite asegurar la confiabilidad de los mismos, el área de comercio dentro de nuestra organización presta un servicio de altísima pues nuestros clientes son un pilar fundamental para seguir adelante en nuestro funcionamiento, estamos en búsqueda constante de satisfacer todas sus necesidades.",
      icono: "/assets/comercializacion.png",
    },
    {
      id: 4,
      titulo: "Insumos médicos y hospitalarios",
      descripcion:
        "Proveemos todo tipo de insumos para instituciones médicas y hospitalarias, desde material básico hasta equipamiento especializado, tenemos dentro de nuestro portafolio una amplia gama de laboratorios reconocidos a nivel mundial, contamos con insumos de papelería y cafetería, odontologia y aseo.",
      icono: "/assets/img-bodega.png",
    },
  ];

  return (
    <div className="w-full relative">
      <PageHero
          title="Servicios Farmacéuticos"
          description="Dedicados a ofrecer soluciones completas para el sector salud, mediante servicios farmacéuticos de alta calidad que cumplen con los más rigurosos estándares de la industria."
      />

      {/* Contenido de servicios con tabs */}
      <div className="bg-gradient-to-br from-white via-white to-[#D4741C] py-12">
        <div className="container mx-auto px-4">
          {/* Tabs de navegación */}
          <div role="tablist" aria-label="Servicios" className="mb-12 grid grid-cols-2 gap-3 px-4 md:flex md:flex-wrap md:justify-center md:px-0">
            {servicios.map((servicio) => {
              const activo = activeService === servicio.id;
              return (
                <button
                  key={servicio.id}
                  type="button"
                  role="tab"
                  id={`tab-servicio-${servicio.id}`}
                  aria-selected={activo}
                  aria-controls={`panel-servicio-${servicio.id}`}
                  onClick={() => setActiveService(servicio.id)}
                  className={`mx-2 mb-2 border-b-4 px-6 py-4 text-lg font-medium transition-colors duration-150 ${
                    activo
                      ? "border-[#D4741C] text-[#561A16]"
                      : "border-transparent text-[#561A16]/60 hover:text-[#561A16]"
                  }`}
                >
                  {servicio.titulo.split(" ")[0]}
                </button>
              );
            })}
          </div>

          {/* Contenido de servicio activo */}
          {servicios
            .filter((servicio) => servicio.id === activeService)
            .map((servicio) => (
            <Reveal
              key={servicio.id}
            >
            <div
              role="tabpanel"
              id={`panel-servicio-${servicio.id}`}
              aria-labelledby={`tab-servicio-${servicio.id}`}
            >
              <div className="flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 mb-8 md:mb-0 md:pr-12">
                  <div className="bg-[#D4741C]/10 rounded-lg overflow-hidden w-full max-w-md mx-auto md:max-w-none">
                    <img
                      src={servicio.icono}
                      alt={servicio.titulo}
                      className="w-full h-80 md:h-96 lg:h-[500px] xl:h-[550px] object-cover"
                    />
                  </div>
                </div>
                <div className="md:w-1/2">
                  <h2 className="font-poppins text-3xl md:text-4xl font-semibold tracking-tight text-[#561A16] mb-6">
                    {servicio.titulo}
                  </h2>
                  <p className="text-lg md:text-xl leading-relaxed text-[#561A16]/80 mb-8">
                    {servicio.descripcion}
                  </p>
                  <div className="flex items-center mb-10">
                    <div className="w-12 h-1 bg-[#D4741C]"></div>
                    <p className="ml-4 text-[#561A16] font-medium">
                      Servicio profesional garantizado
                    </p>
                  </div>
                  <a
                    href="https://wa.me/573173543906"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex bg-[#561A16] text-white px-8 py-3 rounded-lg hover:bg-[#C6441C] transition-[background-color,transform] duration-150 ease-out active:scale-[0.97]"
                  >
                    Más información
                  </a>
                </div>
              </div>
            </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
