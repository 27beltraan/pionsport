export default function Nosotros() {
  return (
    <section className="py-24">

      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-12">
          Sobre Pion Sport
        </h2>

        <p className="text-lg text-center leading-8 text-gray-700">
          En Pion Sport nos especializamos en la confección de indumentaria
          deportiva personalizada para clubes, academias, escuelas de fútbol y
          organizaciones deportivas. Nuestro compromiso es entregar prendas de
          alta calidad que representen la identidad de cada equipo.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-20">

          <div className="shadow-xl rounded-xl p-8">

            <h3 className="text-2xl font-bold mb-4">
              Misión
            </h3>

            <p>
              Diseñar y confeccionar indumentaria deportiva personalizada con
              altos estándares de calidad.
            </p>

          </div>

          <div className="shadow-xl rounded-xl p-8">

            <h3 className="text-2xl font-bold mb-4">
              Visión
            </h3>

            <p>
              Ser referentes en Chile en confección de indumentaria deportiva
              para clubes y academias.
            </p>

          </div>

          <div className="shadow-xl rounded-xl p-8">

            <h3 className="text-2xl font-bold mb-4">
              Valores
            </h3>

            <ul className="space-y-2">
              <li>⚽ Pasión</li>
              <li>🏆 Calidad</li>
              <li>🤝 Compromiso</li>
              <li>💡 Innovación</li>
            </ul>

          </div>

        </div>

      </div>

    </section>
  );
}