import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Das Repository enthält oberhalb noch die Lockfile der Expo-App. Ohne diese
  // Angabe wählt Turbopack das Repo-Wurzelverzeichnis als Workspace-Root.
  turbopack: {
    root: path.resolve(import.meta.dirname),
  },

  // Alle Seiten liegen unter /de und /en. Die Wurzel führt auf die
  // Standardsprache; bewusst als Weiterleitung statt über einen Proxy, damit
  // die Seite vollständig statisch bleibt.
  async redirects() {
    return [
      { source: "/", destination: "/de", permanent: false },
      { source: "/impressum", destination: "/de/impressum", permanent: false },
      {
        source: "/datenschutz",
        destination: "/de/datenschutz",
        permanent: false,
      },
      { source: "/agb", destination: "/de/agb", permanent: false },
    ];
  },

  // Apple lädt die AASA-Datei ohne Dateiendung; ohne Header liefert der
  // Server sie als application/octet-stream aus.
  async headers() {
    return [
      {
        source: "/.well-known/apple-app-site-association",
        headers: [{ key: "Content-Type", value: "application/json" }],
      },
    ];
  },
};

export default nextConfig;
