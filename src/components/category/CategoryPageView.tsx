// components/category/CategoryPageView.tsx
'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Producto } from '@/constants/producto';
import { SearchBar } from './SearchBar';
import { CategoryHero } from './CategoryHero';
import { ProductGrid } from './ProductGrid';

interface CategoryPageViewProps {
    categoriaId: string;
    categoriaNombre: string;
    productos: Producto[];
}

export function CategoryPageView({
    categoriaId,
    categoriaNombre,
    productos
}: CategoryPageViewProps) {
    const [filtroProducto, setFiltroProducto] = useState('');

    // Filtrar productos por búsqueda
    const productosFiltrados = productos.filter((producto: Producto) =>
        producto.nombre.toLowerCase().includes(filtroProducto.toLowerCase()) ||
        (producto.descripcion && producto.descripcion.toLowerCase().includes(filtroProducto.toLowerCase()))
    );

    return (
        <div className="w-full pt-16 relative">
            <CategoryHero
                categoriaId={categoriaId}
                categoriaNombre={categoriaNombre}
                totalProductos={productos.length}
            />

            <div className="bg-gradient-to-br from-white via-white to-[#D4741C]/10 py-12">
                <div className="container mx-auto px-4">
                    {/* Filtros y búsqueda */}
                    <div className="mb-8">
                        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                            <SearchBar
                                value={filtroProducto}
                                onChange={setFiltroProducto}
                                placeholder="Buscar productos..."
                            />

                            <div className="text-sm text-[#561A16]/70">
                                {productosFiltrados.length} producto{productosFiltrados.length !== 1 ? 's' : ''} encontrado{productosFiltrados.length !== 1 ? 's' : ''}
                            </div>
                        </div>
                    </div>

                    <ProductGrid
                        productos={productosFiltrados}
                        filtroProducto={filtroProducto}
                        onClearFilter={() => setFiltroProducto('')}
                    />

                    {/* Botón volver */}
                    <div className="text-center mt-12">
                        <Link
                            href="/products"
                            className="inline-block bg-white text-[#561A16] border-2 border-[#561A16] px-6 py-3 rounded-lg hover:bg-[#561A16] hover:text-white transition-colors font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6441C]"
                        >
                            ← Volver al catálogo completo
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}