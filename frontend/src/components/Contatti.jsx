import { ArrowUpRight, ArrowUp } from "lucide-react";
import { useLang } from "../lib/i18n";
import { CONTENT, CONTACT } from "../lib/content";
import { Reveal, RevealWords } from "./Reveal";
import { scrollToId } from "./SmoothScroll";

export default function Contatti() {
  const { lang } = useLang();
  const t = CONTENT[lang].contatti;
  const f = CONTENT[lang].footer;

  return (
    <section id="contatti" data-testid="contatti-section" className="relative bg-[#F5F3E9] pt-28 md:pt-40">
      <div className="mx-auto max-w-[1500px] px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-16 md:mb-24">
          <span className="md:col-span-3 font-mono-label text-xs tracking-label text-[#D48924] pt-3">{t.label}</span>
          <div className="md:col-span-9">
            <h2 className="font-display font-light text-[#1A3626] text-6xl sm:text-8xl lg:text-[9rem] leading-[0.85]">
              <RevealWords text={t.heading} />
              <span className="italic block text-[#2f4c3a]"><RevealWords text={t.headingEm} /></span>
            </h2>
            <Reveal className="mt-8" y={20}>
              <p className="font-body text-lg md:text-xl text-[#1A3626]/70 max-w-xl leading-relaxed">{t.lead}</p>
            </Reveal>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#1A3626]/15 border border-[#1A3626]/15">
          <Reveal className="bg-[#F5F3E9] p-8 md:p-10">
            <span className="font-mono-label text-[10px] tracking-label text-[#1A3626]/50">{t.addressLabel}</span>
            <p className="font-display text-2xl md:text-3xl text-[#1A3626] mt-4 leading-tight">{CONTACT.address}</p>
            <p className="font-mono-label text-xs text-[#D48924] mt-3">{CONTACT.region}</p>
          </Reveal>
          <Reveal delay={0.08} className="bg-[#F5F3E9] p-8 md:p-10">
            <span className="font-mono-label text-[10px] tracking-label text-[#1A3626]/50">{t.emailLabel}</span>
            <a data-testid="contact-email" href={`mailto:${CONTACT.email}`} className="group flex items-start gap-2 mt-4">
              <span className="font-display text-2xl md:text-3xl text-[#1A3626] break-all leading-tight link-underline">{CONTACT.email}</span>
              <ArrowUpRight className="shrink-0 mt-1 text-[#D48924] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" size={22} />
            </a>
          </Reveal>
          <Reveal delay={0.16} className="bg-[#F5F3E9] p-8 md:p-10">
            <span className="font-mono-label text-[10px] tracking-label text-[#1A3626]/50">{t.phoneLabel}</span>
            <a data-testid="contact-phone" href={`tel:${CONTACT.phoneRaw}`} className="group flex items-start gap-2 mt-4">
              <span className="font-display text-2xl md:text-3xl text-[#1A3626] leading-tight link-underline">{CONTACT.phone}</span>
              <ArrowUpRight className="shrink-0 mt-1 text-[#D48924] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" size={22} />
            </a>
          </Reveal>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-24 md:mt-36 bg-[#1A3626] text-[#F5F3E9]" data-testid="site-footer">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 py-16 md:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
            <div className="flex items-center gap-4">
              <img src="/logo.png" alt="Humus Sapiens" className="h-14 w-14 object-contain invert-0" style={{ filter: "brightness(0) saturate(100%) invert(93%) sepia(6%) saturate(400%) hue-rotate(30deg)" }} />
              <div>
                <div className="font-display text-3xl leading-none">Humus <span className="italic">Sapiens</span></div>
                <div className="font-mono-label text-[10px] tracking-label text-[#F5F3E9]/60 mt-2">{f.tagline}</div>
              </div>
            </div>
            <button
              data-testid="back-to-top"
              onClick={() => scrollToId("hero")}
              className="group flex items-center gap-3 font-mono-label text-xs tracking-label text-[#F5F3E9]/80 hover:text-[#D48924] transition-colors"
            >
              {f.back}
              <span className="w-9 h-9 rounded-full border border-[#F5F3E9]/40 flex items-center justify-center group-hover:border-[#D48924] transition-colors">
                <ArrowUp size={16} />
              </span>
            </button>
          </div>

          {/* Giant wordmark */}
          <div className="mt-16 md:mt-24 overflow-hidden">
            <div className="font-display font-light text-[16vw] leading-[0.8] text-[#F5F3E9]/10 whitespace-nowrap select-none">
              HUMUS SAPIENS
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[#F5F3E9]/15 flex flex-col md:flex-row justify-between gap-3 font-mono-label text-[10px] tracking-label text-[#F5F3E9]/50">
            <span>© {new Date().getFullYear()} Azienda Agricola Humus Sapiens · {f.rights}</span>
            <span>{CONTACT.address}</span>
          </div>
        </div>
      </footer>
    </section>
  );
}
