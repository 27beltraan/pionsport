export default function Beneficios() {
  const beneficios = [
    {
      titulo: "Confección Personalizada",
      descripcion:
        "Cada uniforme se diseña según la identidad de tu club o academia.",
      icono: "👕",
    },
    {
      titulo: "Calidad Profesional",
      descripcion:
        "Materiales resistentes y cómodos para entrenamientos y competencias.",
      icono: "🏆",
    },
    {
      titulo: "Diseño Exclusivo",
      descripcion:
        "Creamos diseños únicos con colores, escudos y auspiciadores.",
      icono: "🎨",
    },
    {
      titulo: "Despacho a Todo Chile",
      descripcion:
        "Realizamos envíos a clubes y academias en todo el país.",
      icono: "🚚",
    },
  ];

  return (
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center mb-4">
          ¿Por qué elegir Pion Sport?
        </h2>

        <p className="text-center text-gray-600 mb-16">
          Somos especialistas en confección de indumentaria deportiva para clubes,
          escuelas y academias de fútbol.
        </p>

        <div className="grid md:grid-cols-4 gap-8">

          {beneficios.map((item, index) => (

            <div
              key={index}
              className="bg-gray-50 rounded-xl shadow-lg p-8 text-center hover:-translate-y-2 duration-300"
            >

              <div className="text-6xl mb-6">
                {item.icono}
              </div>

              <h3 className="text-2xl font-bold mb-4">
                {item.titulo}
              </h3>

              <p className="text-gray-600">
                {item.descripcion}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}