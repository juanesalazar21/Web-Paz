import Link from 'next/link';
import { categorias } from '@/constants/producto';
import PageHero from "@/components/shared/PageHero";

export default function ProductosPage() {
  return (
    <div className="w-full relative">
      <PageHero
        title="Catálogo de Productos"
        description="Explore nuestro completo catálogo con productos farmacéuticos, medicinales, cosméticos y más. Disponemos de una amplia variedad para satisfacer todas sus necesidades."
      />

      {/* Contenido principal - Grid de categorías */}
      <div className="bg-gradient-to-br from-white via-white to-[#C6441C] py-16">
        <div className="container mx-auto px-4">
          {/* Título */}
          <h2 className="font-poppins text-3xl md:text-5xl font-semibold tracking-tight text-center text-[#561A16] mb-12">
            Nuestras Categorías
          </h2>

          {/* Grid de categorías */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {categorias.map((categoria) => (
              <Link
                key={categoria.id}
                href={`/products/${categoria.id}`}
                className="group block bg-white rounded-2xl shadow-lg overflow-hidden transition-shadow duration-200 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6441C]"
              >
                {/* Imagen de la categoría */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={categoria.imagen}
                    alt={categoria.nombre}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                {/* Contenido de la tarjeta */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#561A16] mb-3 font-poppins group-hover:text-[#D4741C] transition-colors">
                    {categoria.nombre}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Explore todos nuestros productos de {categoria.nombre.toLowerCase()}
                  </p>
                  
                  {/* Botón ver productos */}
                  <span
                    className="block w-full text-center bg-[#561A16] text-white py-2 px-4 rounded-lg group-hover:bg-[#D4741C] transition-colors duration-200 font-medium"
                  >
                    Ver Productos
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Información adicional */}
          <div className="text-center mt-12">
            <p className="text-lg text-[#561A16]/70 font-open">
              Seleccione una categoría para explorar nuestros {categorias.length} tipos de productos
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
