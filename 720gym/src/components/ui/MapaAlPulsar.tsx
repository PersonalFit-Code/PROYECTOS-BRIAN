"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import Link from "next/link";

/**
 * Mapa de Google que NO se carga hasta que la persona lo pide: el embed instala cookies de Google
 * nada más abrirse la página y eso exige consentimiento previo. Así la web no necesita banner.
 */
export default function MapaAlPulsar({ src, titulo, className }: { src: string; titulo: string; className?: string }) {
  const [visible, setVisible] = useState(false);
  if (visible) {
    return <iframe title={titulo} src={src} className={className} referrerPolicy="no-referrer-when-downgrade" />;
  }
  return (
    <div className="absolute inset-0 grid place-items-center bg-suelo p-6 text-center">
      <div className="max-w-sm">
        <MapPin className="mx-auto size-9 text-white/70" strokeWidth={1.5} aria-hidden />
        <p className="subtitular mt-3 text-[20px]">Ver el mapa</p>
        <p className="mt-2 text-[13.5px] leading-relaxed text-white/65">
          El mapa lo ofrece Google, que puede instalar sus propias cookies al cargarlo. Solo se carga si lo pides.{" "}
          <Link href="/legal/cookies" className="underline underline-offset-4 hover:text-white">
            Más información
          </Link>
        </p>
        <button type="button" onClick={() => setVisible(true)} className="boton-info subtitular mt-5 inline-flex h-11 items-center justify-center px-6 text-[15px] text-white">
          Cargar el mapa
        </button>
      </div>
    </div>
  );
}
