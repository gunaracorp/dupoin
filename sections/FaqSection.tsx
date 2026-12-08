import Reveal from "@/components/Reveal";
import Faq from "@/components/Faq";

export default function FaqSection() {
  return (
    <section id="faq" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <Reveal cls="sec-head center">
          <span className="eyebrow">FAQ</span>
          <h2 className="h2">
            Pertanyaan yang <span className="hl">Sering Ditanyakan</span>
          </h2>
        </Reveal>
        <Faq />
      </div>
    </section>
  );
}
