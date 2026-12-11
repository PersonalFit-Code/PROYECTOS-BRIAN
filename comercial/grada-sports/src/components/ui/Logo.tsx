import { cn } from "@/lib/utils";

/**
 * Logo real de Grada Sports (PNG de 420 × 126 con fondo transparente). `blanco` usa la versión con
 * los mismos trazos en blanco, para fondos marinos o azules. Las dos salen de scripts/generar_datos.py.
 */
export default function Logo({ blanco = false, className }: { blanco?: boolean; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={blanco ? "/marca/grada-sports-blanco.png" : "/marca/grada-sports.png"}
      width={420}
      height={126}
      alt="Grada Sports"
      className={cn("h-9 w-auto", className)}
    />
  );
}
