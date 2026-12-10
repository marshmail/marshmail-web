/**
 * Web app manifest of marshmail-web (vite-plugin-pwa writes it as manifest.webmanifest). Colours
 * follow the light theme (src/styles/theme.css: surface and primary). The manifest is one static
 * file for every user, so it is in English, the default language (ADR 0015).
 */
export const manifest = {
  name: "Marshmail",
  short_name: "Marshmail",
  description: "Marshmail email",
  lang: "en",
  start_url: "/",
  scope: "/",
  display: "standalone" as const,
  theme_color: "#f6f8fc",
  background_color: "#f6f8fc",
  icons: [
    { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
    { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
    {
      src: "/icons/icon-maskable-512.png",
      sizes: "512x512",
      type: "image/png",
      purpose: "maskable",
    },
    { src: "/icons/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
  ],
};
