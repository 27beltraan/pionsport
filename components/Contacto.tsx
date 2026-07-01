export default function Contacto() {
  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-900">
            Contáctanos
          </h2>

          <p className="text-gray-600 mt-4 text-lg">
            ¿Tienes un proyecto en mente? Escríbenos y te ayudaremos a crear la
            indumentaria perfecta para tu equipo.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Información */}
          <div className="bg-gray-100 rounded-2xl p-10 shadow-lg">

            <h3 className="text-3xl font-bold mb-8">
              Información de Contacto
            </h3>

            <div className="space-y-8">

              <div className="flex gap-4">
                <span className="text-3xl">📍</span>

                <div>
                  <h4 className="font-bold">Dirección</h4>
                  <p className="text-gray-600">
                    Juegos infantiles 3307 - B, Chile
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="text-3xl">📞</span>

                <div>
                  <h4 className="font-bold">Teléfono</h4>
                  <p className="text-gray-600">
                    +56 9 46569711
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="text-3xl">✉️</span>

                <div>
                  <h4 className="font-bold">Correo</h4>
                  <p className="text-gray-600">
                    marketing.realsanjoaquin@gmail.com
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="text-3xl">🕒</span>

                <div>
                  <h4 className="font-bold">Horario</h4>
                  <p className="text-gray-600">
                    Lunes a Viernes
                    <br />
                    09:00 - 18:00 hrs
                  </p>
                </div>
              </div>

            </div>

          </div>

          {/* Formulario */}
          <div className="bg-white rounded-2xl shadow-xl p-10 border">

            <h3 className="text-3xl font-bold mb-8">
              Solicita una Cotización
            </h3>

            <form className="space-y-6">

              <input
                type="text"
                placeholder="Nombre"
                className="w-full border rounded-lg p-4"
              />

              <input
                type="email"
                placeholder="Correo electrónico"
                className="w-full border rounded-lg p-4"
              />

              <input
                type="text"
                placeholder="Club o Institución"
                className="w-full border rounded-lg p-4"
              />

              <input
                type="tel"
                placeholder="Teléfono"
                className="w-full border rounded-lg p-4"
              />

              <textarea
                rows={5}
                placeholder="Cuéntanos qué tipo de indumentaria necesitas..."
                className="w-full border rounded-lg p-4"
              ></textarea>

              <button
                className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-lg text-lg font-semibold transition"
              >
                Enviar Solicitud
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}