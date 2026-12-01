"use client";

import { Check, Copy, ExternalLink, Gift, Smartphone } from "lucide-react";
import { useState } from "react";
import { site } from "@/content/site";
import { fr } from "@/lib/typo";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";

/** Numéro de dépôt, copiable en un geste. */
function Deposit({ deposit }: { deposit: NonNullable<typeof site.gifts.deposit> }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(deposit.number);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {}
  };
  return (
    <div className="mx-auto mt-10 flex max-w-sm flex-col items-center border border-gold/40 bg-pearl px-6 py-8 text-center">
      <Smartphone className="h-6 w-6 text-gold-ink" strokeWidth={1.25} aria-hidden="true" />
      <p className="eyebrow mt-4 !text-[0.65rem] text-plum">{deposit.label}</p>
      <a href={`tel:+${deposit.number}`} className="mt-2 font-display text-3xl tracking-[0.04em] text-night [font-variant-numeric:lining-nums_tabular-nums] md:text-4xl">
        {deposit.display}
      </a>
      <button type="button" onClick={copy} className="btn-outline mt-6 border-gold-deep text-gold-ink hover:bg-gold-deep hover:text-white" aria-live="polite">
        {copied ? <Check className="h-4 w-4" strokeWidth={1.25} aria-hidden="true" /> : <Copy className="h-4 w-4" strokeWidth={1.25} aria-hidden="true" />}
        {copied ? site.gifts.copied : site.gifts.copy}
      </button>
    </div>
  );
}

export function Gifts() {
  const { gifts } = site;
  return (
    <section id="cadeaux" className="bg-white px-5 py-24 md:py-32">
      <div className="mx-auto max-w-3xl">
        <SectionTitle title={gifts.title} tone="light" />
        <GoldDivider tone="light" className="mt-6" />
        <Reveal className="mx-auto mt-10 max-w-xl text-center">
          <Gift className="mx-auto h-7 w-7 text-gold-ink" strokeWidth={1.25} aria-hidden="true" />
          {gifts.note && <p className="mt-6 font-display text-2xl font-light italic leading-snug text-night md:text-[1.75rem]">{fr(gifts.note)}</p>}
          {gifts.intro && <p className="mt-5 text-lg leading-relaxed text-night/80">{fr(gifts.intro)}</p>}
        </Reveal>
        {gifts.deposit && (
          <Reveal delay={0.15}>
            <Deposit deposit={gifts.deposit} />
          </Reveal>
        )}
        {gifts.items.length > 0 && (
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {gifts.items.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08}>
                <article className="flex h-full flex-col items-center border border-gold/30 bg-pearl px-6 py-10 text-center">
                  <h3 className="font-display text-2xl text-night">{item.title}</h3>
                  {item.description && <p className="mt-3 leading-relaxed text-night/80">{item.description}</p>}
                  {item.url && (
                    <a href={item.url} target="_blank" rel="noopener noreferrer" className="btn-outline mt-6 text-night hover:bg-night hover:text-pearl">
                      {item.linkLabel ?? item.title}
                      <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.25} aria-hidden="true" />
                    </a>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
