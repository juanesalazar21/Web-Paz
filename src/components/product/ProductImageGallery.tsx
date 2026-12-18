// components/product/ProductImageGallery.tsx
'use client';
import { useState } from 'react';

interface ProductImageGalleryProps {
    image: string;
    nombre: string;
}

export function ProductImageGallery({ image, nombre }: ProductImageGalleryProps) {
    const [imageError, setImageError] = useState(false);
    const [isZoomed, setIsZoomed] = useState(false);

    const handleImageError = () => {
        setImageError(true);
    };

    const imageSrc = imageError ? '/assets/placeholder-product.png' : image;

    return (
        <div className="space-y-4">
            {/* Imagen Principal */}
            <button
                type="button"
                aria-label="Ampliar imagen"
                aria-pressed={isZoomed}
                className={`relative block w-full aspect-square bg-gray-100 rounded-xl overflow-hidden group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6441C] ${isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'}`}
                onClick={() => setIsZoomed(!isZoomed)}
            >
                <img
                    src={imageSrc}
                    alt={nombre}
                    className={`w-full h-full object-cover transition-transform duration-300 ${isZoomed ? 'scale-150' : 'group-hover:scale-105'
                        }`}
                    onError={handleImageError}
                />

                {/* Indicador de zoom */}
                {!isZoomed && (
                    <div aria-hidden="true" className="absolute bottom-4 right-4 bg-black/50 text-white px-3 py-1 rounded-lg text-sm opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                        Click para ampliar
                    </div>
                )}
            </button>
        </div>
    );
}