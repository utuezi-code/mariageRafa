import { Shirt } from "lucide-react";
import { site, type SiteImage } from "@/content/site";
import { fr } from "@/lib/typo";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { OgiveArch } from "@/components/ui/OgiveArch";
import { Reveal } from "@/components/ui/Reveal";
import { Rose } from "@/components/ui/Rose";
import { SectionTitle } from "@/components/ui/SectionTitle";

/** Uniforme des invités : photo du pagne dans l'arche d'ogive, et son coût. */
export function Uniform({ image }: { image: SiteImage | null }) {
  const { uniform } = site;
  return (
    <section id="uniforme" className="relative overflow-hidden border-y border-gold/20 bg-white px-5 py-24 md:py-32">
      <Rose play="inView" color="#8E6A2A" opacity={0.3} className="pointer-events-none absolute -left-8 bottom-10 w-32 -rotate-12 md:left-8 md:w-40" />
      <div className="relative mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-2 md:gap-16">
        <Reveal className="order-2 md:order-1">
          <OgiveArch image={image} draw={false} overlay={false} className="mx-auto aspect-[4/5] w-full max-w-[22rem] md:max-w-md">
            {!image && (
              <div className="flex aspect-[4/5] items-center justify-center text-gold-ink">
                <Shirt className="h-16 w-16" strokeWidth={1} aria-hidden="true" />
              </div>
            )}
          </OgiveArch>
        </Reveal>

        <div className="order-1 text-center md:order-2">
          <Reveal>
            <p className="eyebrow text-gold-ink">{uniform.eyebrow}</p>
          </Reveal>
          <SectionTitle title={uniform.title} tone="light" className="mt-4" />
          <GoldDivider tone="light" className="mt-6" />

          <Reveal delay={0.2}>
            <div className="foil mx-auto mt-10 inline-flex flex-col items-center border border-gold/40 bg-pearl px-10 py-7">
              <span aria-hidden="true" className="pointer-events-none absolute inset-1.5 border border-gold/15" />
              <p className="eyebrow relative !text-[0.65rem] text-plum">{uniform.priceLabel}</p>
              <p className="relative mt-2 whitespace-nowrap font-display text-5xl font-light text-night [font-variant-numeric:lining-nums] lg:text-6xl">{fr(uniform.price)}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
