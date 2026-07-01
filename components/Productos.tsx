export default function Productos() {
  const productos = [
    "Camisetas Personalizadas",
    "Shorts Deportivos",
    "Buzos Deportivos",
    "Polerones",
    "Cortavientos",
    "Parkas",
  ];

  return (
    <section className="bg-gray-100 py-20">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-14">
          Productos que confeccionamos
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {productos.map((producto, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden"
            >
              <div className="h-60 bg-gray-300"></div>

              <div className="p-6">

                <h3 className="font-bold text-2xl">
                  {producto}
                </h3>

                <button className="mt-6 bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700">
                  Ver más
                </button>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}