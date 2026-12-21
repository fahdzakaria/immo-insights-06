import type { NextConfig } from "next";

// En-têtes de sécurité sur toutes les pages : interdit d'afficher le site dans
// une iframe d'un autre domaine (clickjacking), bloque la devinette de type
// MIME, limite le Referer envoyé et coupe caméra, micro et géolocalisation.
const ENTETES_SECURITE = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "standalone", // image Docker légère (Phase 7 : déploiement)
  async headers() {
    return [{ source: "/:path*", headers: ENTETES_SECURITE }];
  },
};

export default nextConfig;
