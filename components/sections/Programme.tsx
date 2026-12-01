"use client";

import { m, useScroll, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { formatTimeShort } from "@/lib/events";
import { hhmmToMinutes, type Phase } from "@/lib/date";
import { fr } from "@/lib/typo";
import { GeometricPattern } from "@/components/ui/GeometricPattern";
import { StepIcon } from "@/components/ui/icons";
import { Monogram } from "@/components/ui/Monogram";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";

const STEPS = [...site.programme.steps].sort((a, b) => hhmmToMinutes(a.time) - hhmmToMinutes(b.time));

/** Index de l'étape en cours (heure d'Abidjan = UTC), ou -1 avant la première. */
function currentStepIndex(now: Date) {
  const minutes = now.getUTCHours() * 60 + now.getUTCMinutes();
  let idx = -1;
  STEPS.forEach((s, i) => {
    if (hhmmToMinutes(s.time) <= minutes) idx = i;
  });
  return idx;
}

/** Programme vide : monogramme, texte d'attente et filet or qui respire. */
function Pending() {
  return (
    <Reveal className="mt-14 flex flex-col items-center text-center md:mt-16">
      <Monogram play="inView" className="h-28 w-28 md:h-32 md:w-32" />
      <p className="mx-auto mt-8 max-w-[26ch] font-display text-2xl font-light italic leading-snug text-pearl/90 md:text-3xl">
        {fr(site.programme.pending)}
      </p>
      <span aria-hidden="true" className="line-breathe mt-8 block h-px w-40 bg-gradient-to-r from-transparent via-champagne to-transparent" />
    </Reveal>
  );
}

function Timeline({ phase }: { phase: Phase }) {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const [current, setCurrent] = useState(-1);

  useEffect(() => {
    if (phase !== "jourj") return;
    const update = () => setCurrent(currentStepIndex(new Date()));
    update();
    const t = setInterval(update, 30_000);
    return () => clearInterval(t);
  }, [phase]);

  return (
    <ol ref={listRef} className="relative mx-auto mt-16 max-w-2xl md:mt-20">
      {/* fil doré qui relie les icônes, tracé au scroll */}
      <span aria-hidden="true" className="absolute bottom-10 left-7 top-10 w-px bg-champagne/15 md:left-9" />
      <m.span
        aria-hidden="true"
        style={{ scaleY }}
        className="absolute bottom-10 left-7 top-10 w-px origin-top bg-gradient-to-b from-champagne via-gold to-gold-deep md:left-9"
      />

      {STEPS.map((step, i) => {
        const isCurrent = i === current;
        return (
          <li key={`${step.time}-${i}`} className="relative flex items-center gap-4 py-5 md:gap-7 md:py-6">
            {/* icône */}
            <span
              className={`relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border transition-colors duration-700 md:h-[4.5rem] md:w-[4.5rem] ${
                isCurrent ? "animate-halo border-champagne bg-champagne text-night" : "border-gold/60 bg-night text-champagne"
              }`}
            >
              <StepIcon name={step.icon} className="h-6 w-6 md:h-8 md:w-8" />
            </span>

            <Reveal y={14} delay={i * 0.08} className="flex min-w-0 flex-1 items-center gap-4 md:gap-6">
              {/* heure | intitulé, comme sur le faire-part */}
              <p className={`w-[5.2rem] shrink-0 font-display text-[2rem] font-medium leading-none [font-variant-numeric:lining-nums_tabular-nums] md:w-32 md:text-5xl ${isCurrent ? "text-pearl" : "text-gold-gradient"}`}>
                <time dateTime={`${site.identity.weddingDay}T${step.time}`}>{formatTimeShort(step.time)}</time>
              </p>
              <span aria-hidden="true" className="h-12 w-px shrink-0 bg-gradient-to-b from-transparent via-champagne/70 to-transparent md:h-14" />
              <div className="min-w-0">
                <p className="text-[0.98rem] font-medium leading-snug text-pearl md:text-lg">{step.label}</p>
                {isCurrent && <p className="eyebrow mt-2 !text-[0.6rem] text-champagne">{site.programme.nowLabel}</p>}
              </div>
            </Reveal>
          </li>
        );
      })}
    </ol>
  );
}

export function Programme({ phase }: { phase: Phase }) {
  const { programme } = site;
  return (
    <section id="programme" className="velvet grain relative overflow-hidden px-5 py-24 text-pearl md:py-32">
      <GeometricPattern id="pattern-programme" opacity={0.07} />
      <div className="relative z-[2] mx-auto max-w-5xl">
        <SectionTitle title={programme.title} />

        {STEPS.length === 0 ? <Pending /> : <Timeline phase={phase} />}

        {programme.closing && (
          <Reveal className="mt-16 text-center md:mt-20">
            <p className="mx-auto max-w-[32ch] font-display text-2xl font-light italic leading-snug text-gold-gradient md:text-3xl">{fr(programme.closing)}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
