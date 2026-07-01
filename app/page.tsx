import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Beneficios from "../components/Beneficios";
import Proceso from "../components/Proceso";
import Cotizacion from "../components/Cotizacion";
import MisionVision from "../components/MisionVision";





export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Beneficios />
      <Proceso />
      <MisionVision />
      <Cotizacion />
    </>
  );
}
