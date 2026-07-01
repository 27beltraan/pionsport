export default function Servicios() {
  const servicios = [
    {
      titulo: "Uniformes de Competencia",
      texto: "Camisetas, shorts y medias totalmente personalizadas.",
      icono: "⚽",
    },
    {
      titulo: "Ropa de Entrenamiento",
      texto: "Buzos, polerones, cortavientos y más.",
      icono: "🏃",
    },
    {
      titulo: "Personalización",
      texto: "Escudos, nombres, números y auspiciadores.",
      icono: "🎨",
    },
    {
      titulo: "Academias y Clubes",
      texto: "Vestimos instituciones deportivas de todo Chile.",
      icono: "🏆",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-14">
          Nuestros Servicios
        </h2>

        <div className="grid md:grid-cols-4 gap-8">

          {servicios.map((item, index) => (
            <div
              key={index}
              className="shadow-xl rounded-xl p-8 text-center hover:-translate-y-2 transition"
            >
              <div className="text-5xl mb-5">{item.icono}</div>

              <h3 className="font-bold text-xl mb-3">
                {item.titulo}
              </h3>

              <p className="text-gray-600">
                {item.texto}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}