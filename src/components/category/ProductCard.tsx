// components/category/ProductCard.tsx
'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Producto } from '@/constants/producto';

interface ProductCardProps {
    producto: Producto;
}

export function ProductCard({ producto }: ProductCardProps) {
    const [imageError, setImageError] = useState(false);

    const handleImageError = () => {
        setImageError(true);
    };

    return (
        <Link
            href={`/products/detail/${producto.id}`}
            className="group block bg-white rounded-xl shadow-md overflow-hidden transition-shadow duration-200 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6441C]"
        >
            {/* Imagen del producto */}
            <div className="relative h-48 overflow-hidden bg-gray-100">
                <img
                    src={imageError ? '/assets/placeholder-product.png' : producto.imagen}
                    alt={producto.nombre}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200 ease-out"
                    onError={handleImageError}
                />
            </div>

            {/* Información del producto */}
            <div className="p-4">
                <h3 className="font-bold text-[#561A16] mb-2 line-clamp-2 group-hover:text-[#D4741C] transition-colors">
                    {producto.nombre}
                </h3>

                {producto.descripcion && (
                    <p className="text-gray-600 text-sm mb-3 line-clamp-3">
                        {producto.descripcion}
                    </p>
                )}

                {/* Acción */}
                <div className="flex gap-2">
                    <span
                        className="flex-1 text-center bg-[#561A16] text-white py-2 px-3 rounded-lg text-sm group-hover:bg-[#D4741C] transition-colors"
                    >
                        Ver más
                    </span>
                </div>
            </div>
        </Link>
    );
}
