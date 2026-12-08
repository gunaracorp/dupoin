import Tape from "@/components/Tape";
import Hero from "@/sections/Hero";
import Produk from "@/sections/Produk";
import Akun from "@/sections/Akun";
import Platform from "@/sections/Platform";
import Keunggulan from "@/sections/Keunggulan";
import Dana from "@/sections/Dana";
import Promo from "@/sections/Promo";
import Insights from "@/sections/Insights";
import Maura from "@/sections/Maura";
import Langkah from "@/sections/Langkah";
import FaqSection from "@/sections/FaqSection";
import CtaBand from "@/sections/CtaBand";

export default function HomePage() {
  return (
    <>
      <Tape />
      <Hero />
      <main id="main">
        <Produk />
        <Akun />
        <Platform />
        <Keunggulan />
        <Dana />
        <Promo />
        <Insights />
        <Maura />
        <Langkah />
        <FaqSection />
        <CtaBand />
      </main>
    </>
  );
}
