'use client'
import LineaEticaForm from '@/components/etic/EticForm';
import React from 'react'
import PageHero from "@/components/shared/PageHero";

export default function PQRS() {




    return (
        <div className="w-full relative">
            <PageHero
                title="Línea Ética"
                description="Nuestra línea ética está diseñada para garantizar que todas las operaciones y decisiones dentro de Colombo Farmacéutica SAS se realicen con integridad, transparencia y responsabilidad. Promovemos un ambiente de trabajo donde se respetan los valores éticos y se fomenta la confianza entre nuestros empleados, clientes y socios."
            />



            {/* Contenido de servicios con tabs */}
            <div className="bg-gradient-to-br from-white via-white to-[#D4741C] py-12">
                <LineaEticaForm />

            </div>

        </div>
    );
}