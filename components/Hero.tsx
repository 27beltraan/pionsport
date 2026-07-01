export default function Hero() {
  return (
    <section
      className="h-[90vh] bg-cover bg-center flex items-center"
      style={{
  backgroundImage: "url('/IMG_3127.jpg')",
}}
    >
      <div className="bg-black/60 w-full h-full flex items-center">
        <div className="max-w-7xl mx-auto px-6 text-white">
          <h1 className="text-6xl font-bold mb-6">
            Confeccionamos la identidad de tu equipo
          </h1>

          <p className="text-xl max-w-2xl mb-10">
            Diseñamos y fabricamos indumentaria deportiva personalizada para
            clubes, academias, escuelas de fútbol e instituciones deportivas.
          </p>

          <div className="flex gap-5">
            <button className="bg-red-600 hover:bg-red-700 px-8 py-4 rounded-lg font-semibold transition">
              Solicitar Cotización
            </button>

            <button className="border border-white hover:bg-white hover:text-black px-8 py-4 rounded-lg transition">
              Ver Trabajos
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}