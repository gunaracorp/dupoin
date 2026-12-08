import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/sections/Footer";
import WaWidget from "@/components/WaWidget";
import ToTop from "@/components/ToTop";
import {
  SITE_URL,
  SITE_NAME,
  SITE_TITLE,
  SITE_DESCRIPTION,
  OG_DESCRIPTION,
  JSON_LD_SCHEMAS,
} from "@/lib/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--f-main",
  display: "swap",
});
const grotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--f-disp",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    "dupoin",
    "dupoin futures",
    "broker berlisensi BAPPEBTI",
    "broker futures Indonesia",
    "trading forex Indonesia",
    "trading emas XAUUSD",
    "saham AS Indonesia",
    "local commodities JFX",
    "GOL250 emas 250 gram",
    "MetaTrader 5 Indonesia",
    "buka akun trading",
    "Maura Shafitri Dupoin",
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: OG_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: OG_DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#04090f",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${jakarta.variable} ${grotesk.variable}`}>
      <body>
        {JSON_LD_SCHEMAS.map((schema, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
        <Nav />
        {children}
        <Footer />
        <WaWidget />
        <ToTop />
      </body>
    </html>
  );
}
