'use client'
import PQRSForm from '@/components/PQRS/PQRSForm';
import React from 'react'
import PageHero from "@/components/shared/PageHero";

export default function PQRS() {




    return (
        <div className="w-full relative">
            <PageHero
                title="PQRS"
                description="En Colombo Farmacéutica SAS, valoramos la comunicación con nuestros clientes y usuarios. Por ello, hemos implementado un sistema de PQRS (Peticiones, Quejas, Reclamos y Sugerencias) para atender sus inquietudes y mejorar continuamente nuestros productos y servicios. Su opinión es fundamental para nosotros."
            />



            {/* Contenido de servicios con tabs */}
            <div className="bg-gradient-to-br from-white via-white to-[#D4741C] py-12">
                <PQRSForm />

            </div>

        </div>
    );
}