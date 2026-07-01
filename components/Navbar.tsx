"use client";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
const enMantencion = () => {
  alert("🚧 Esta sección se encuentra actualmente en mantención.");
};

  return (
    <nav className="bg-black text-white px-8 py-4 flex justify-between items-center">
      <Image
  src="/logop.png"
  alt="Pion Sport"
  width={150}
  height={80}
  priority
/>

      <ul className="flex gap-8">
        <Link href="/">
  Inicio
</Link>
        <li>
  <button
    onClick={enMantencion}
    className="hover:text-red-500 transition cursor-pointer"
  >
    Productos
  </button>
</li>

        <li>
  <button
    onClick={enMantencion}
    className="hover:text-red-500 transition cursor-pointer"
  >
    Clubes
  </button>
</li>

<li>
  <button
    onClick={enMantencion}
    className="hover:text-red-500 transition cursor-pointer"
  >
    Cotización
  </button>
</li>
        
        <li>
  <Link
    href="/contacto"
    className="hover:text-red-500 transition"
  >
    Contacto
  </Link>
</li>
      </ul>
    </nav>
  );
}

