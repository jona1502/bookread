import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Das Repository enthält oberhalb noch die Lockfile der Expo-App. Ohne diese
  // Angabe wählt Turbopack das Repo-Wurzelverzeichnis als Workspace-Root.
  turbopack: {
    root: path.resolve(import.meta.dirname),
  },
};

export default nextConfig;
