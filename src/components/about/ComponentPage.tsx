'use client'


import Mission from "./Mission";
import Vision from "./Vision";
import QualityPolicy from "./QualityPolicy";
import AboutUs from "./AboutUs";
import PageHero from "@/components/shared/PageHero";

const ComponentPage = () => {


    return (
        <div className="w-full relative">
            <PageHero
                title="Sobre Nuestra Empresa"
                description="Conoce nuestra trayectoria y los valores familiares que nos guían en nuestro compromiso con la excelencia, brindando soluciones farmacéuticas confiables y de calidad certificada."
            />



            {/* Contenido de servicios con tabs */}
            <div className="bg-gradient-to-br from-white via-white to-[#D4741C] ">
                <AboutUs />
                <QualityPolicy />
                <Mission />
                <Vision />
            </div>

        </div>
    );
}

export default ComponentPage