import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

/**
 * Demo para enseñar. Todas las fotos y las fuentes se sirven desde la propia web (`'self'`): no se
 * carga nada de otros dominios. No hay APIs ni envío de formularios: el de presupuesto solo abre
 * WhatsApp en otra pestaña.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  `connect-src 'self'${isDev ? " ws:" : ""}`,
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()" },
  /* Es una demo: que ningún buscador la indexe ni compita con la web real de Grada Sports. */
  { key: "X-Robots-Tag", value: "noindex, nofollow" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  /* La dirección antigua del apartado de boxes. Temporal (307): los apartados pasarán a subdominios. */
  async redirects() {
    return [{ source: "/equipa-tu-box", destination: "/box", permanent: false }];
  },
};

export default nextConfig;
