export default function MisionVision() {
  return (
    <section className="bg-gray-100 py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-900">
            Nuestra Esencia
          </h2>

          <p className="text-gray-600 mt-4 text-lg">
            Trabajamos para vestir la identidad de cada equipo con calidad,
            innovación y compromiso.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {/* MISIÓN */}
          <div className="bg-white rounded-2xl shadow-xl p-10 hover:-translate-y-2 transition duration-300">
            <div className="text-5xl mb-6">🎯</div>

            <h3 className="text-3xl font-bold mb-5 text-red-600">
              Misión
            </h3>

            <p className="text-gray-600 leading-8">
              Proveer indumentaria y artículos deportivos de calidad, ofreciendo soluciones accesibles e innovadoras para deportistas, clubes e instituciones, contribuyendo al desarrollo del deporte y fomentando valores como el compromiso, la disciplina y el trabajo en equipo.
La misión refleja el compromiso de la empresa con la calidad, la innovación y la satisfacción del cliente, aspectos fundamentales dentro de la gestión de operaciones, ya que orientan las decisiones relacionadas con la producción y el servicio.


            </p>
          </div>

          {/* VISIÓN */}
          <div className="bg-white rounded-2xl shadow-xl p-10 hover:-translate-y-2 transition duration-300">
            <div className="text-5xl mb-6">👁️</div>

            <h3 className="text-3xl font-bold mb-5 text-red-600">
              Visión
            </h3>

            <p className="text-gray-600 leading-8">
              Ser una empresa líder y reconocida en Chile en la comercialización y desarrollo de productos deportivos, destacándose por la calidad de sus productos, la confianza de sus clientes y su aporte al crecimiento del deporte formativo y profesional.
La visión evidencia la intención de posicionarse como una empresa referente dentro del mercado deportivo nacional, lo que implica mantener procesos eficientes, innovación permanente y un adecuado control de la calidad.
            </p>
          </div>

          {/* VALORES */}
          <div className="bg-white rounded-2xl shadow-xl p-10 hover:-translate-y-2 transition duration-300">

            <div className="text-5xl mb-6">❤️</div>

            <h3 className="text-3xl font-bold mb-5 text-red-600">
              Nuestros Valores
            </h3>

            <ul className="space-y-4 text-gray-600">

              <li>⚽ Pasión por el deporte.</li>

              <li>🏆 Calidad en cada prenda.</li>

              <li>🤝 Compromiso con nuestros clientes.</li>

              <li>💡 Innovación y creatividad.</li>

              <li>👥 Trabajo en equipo.</li>

              <li>⭐ Responsabilidad y confianza.</li>

            </ul>

          </div>

        </div>

      </div>
    </section>
  );
}