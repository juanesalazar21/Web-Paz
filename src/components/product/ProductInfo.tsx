// components/product/ProductInfo.tsx
import { Producto } from '@/constants/producto';

interface ProductInfoProps {
    product: Producto;
    categoryName: string;
}

export function ProductInfo({ product, categoryName }: ProductInfoProps) {
    return (
        <div className="space-y-4 mb-6">
            {/* Categoría */}
            <div className="inline-block">
                <span className="bg-[#D4741C]/10 text-[#D4741C] px-3 py-1 rounded-full text-sm font-medium">
                    {categoryName}
                </span>
            </div>

            {/* Nombre del Producto */}
            <h1 className="font-poppins text-3xl md:text-4xl font-bold text-[#561A16]">
                {product.nombre}
            </h1>

            {/* ID del Producto */}
            <p className="text-sm text-gray-500">
                Código: <span className="font-mono font-medium">#{product.id}</span>
            </p>

            {/* Descripción */}
            {product.descripcion && (
                <div className="border-t border-b border-gray-200 py-4 my-4">
                    <h2 className="text-lg font-semibold text-[#561A16] mb-2">
                        Descripción
                    </h2>
                    <p className="text-gray-700 leading-relaxed">
                        {product.descripcion}
                    </p>
                </div>
            )}
        </div>
    );
}
