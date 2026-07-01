export default function Cotizacion() {
  return (
    <section
      className="relative h-[550px] flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1517927033932-b3d18e61fb3a?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      {/* Capa oscura */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Contenido */}
      <div className="relative z-10 max-w-4xl text-center text-white px-6">

        <span className="uppercase tracking-[5px] text-red-500 font-semibold">
          PION SPORT
        </span>

        <h2 className="text-5xl md:text-6xl font-extrabold mt-6 mb-6">
          ¿Tienes un proyecto deportivo?
        </h2>

        <p className="text-xl text-gray-200 leading-8 mb-10">
          Diseñamos y confeccionamos uniformes personalizados para clubes,
          academias, colegios y organizaciones deportivas de todo Chile.
          Cuéntanos tu idea y nosotros la hacemos realidad.
        </p>

        <div className="flex justify-center gap-6 flex-wrap">

          <button className="bg-red-600 hover:bg-red-700 px-8 py-4 rounded-lg text-lg font-semibold transition duration-300">
            Solicitar Cotización
          </button>

          <button className="border border-white hover:bg-white hover:text-black px-8 py-4 rounded-lg text-lg transition duration-300">
            Ver Trabajos
          </button>

        </div>

      </div>
    </section>
  );
}