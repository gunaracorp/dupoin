import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Dupoin Futures — All-in-One Trading App",
    short_name: "Dupoin",
    description:
      "Broker futures berlisensi BAPPEBTI: Forex, Emas, Futures, Saham AS & Komoditas Lokal dalam satu akun.",
    lang: "id",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#04090f",
    theme_color: "#04090f",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
