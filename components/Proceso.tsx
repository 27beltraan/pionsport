export default function Proceso() {
  const pasos = [
    {
      numero: "01",
      titulo: "Cuéntanos tu idea",
      descripcion:
        "Explícanos cómo imaginas la indumentaria de tu club o academia.",
    },
    {
      numero: "02",
      titulo: "Diseñamos",
      descripcion:
        "Nuestro equipo desarrolla una propuesta personalizada.",
    },
    {
      numero: "03",
      titulo: "Aprobación",
      descripcion:
        "Revisas el diseño y realizamos los ajustes necesarios.",
    },
    {
      numero: "04",
      titulo: "Confeccionamos",
      descripcion:
        "Fabricamos cada prenda utilizando materiales de alta calidad.",
    },
    {
      numero: "05",
      titulo: "Entrega",
      descripcion:
        "Despachamos tu pedido listo para vestir a todo el equipo.",
    },
  ];

  return (
    <section className="bg-black text-white py-24">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center mb-4">
          Nuestro Proceso
        </h2>

        <p className="text-center text-gray-300 mb-16">
          Acompañamos a nuestros clientes desde la idea hasta la entrega final.
        </p>

        <div className="grid md:grid-cols-5 gap-8">

          {pasos.map((paso) => (
            <div
              key={paso.numero}
              className="text-center"
            >
              <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-6">
                {paso.numero}
              </div>

              <h3 className="text-2xl font-bold mb-4">
                {paso.titulo}
              </h3>

              <p className="text-gray-300">
                {paso.descripcion}
              </p>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}