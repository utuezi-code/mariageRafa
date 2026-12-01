import { Cake, Camera, Car, Landmark, Music, Sparkles, UtensilsCrossed, type LucideProps } from "lucide-react";
import type { EventIcon, ProgrammeIcon } from "@/content/site";

/** Mosquée au trait (dôme + minarets), même style que lucide. */
export function MosqueIcon({ className, strokeWidth = 1.25 }: LucideProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 3.5c0 1.2-1 1.6-1 2.5" />
      <path d="M6 13c0-3.3 2.7-5.5 6-7 3.3 1.5 6 3.7 6 7" />
      <path d="M5 21v-8h14v8" />
      <path d="M10 21v-3a2 2 0 0 1 4 0v3" />
      <path d="M2 21V10l1-2 1 2v11" />
      <path d="M20 21V10l1-2 1 2v11" />
      <path d="M1.5 21h21" />
    </svg>
  );
}

/** Deux alliances entrelacées. */
export function RingsIcon({ className, strokeWidth = 1.25 }: LucideProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="9" cy="14" r="5.5" />
      <circle cx="15" cy="14" r="5.5" />
      <path d="M7.5 5.5 9 3.5l1.5 2" />
      <path d="M8 5.5h2" />
    </svg>
  );
}

/** Deux tambours (djembé / tam-tam) au trait. */
export function DrumIcon({ className, strokeWidth = 1.25 }: LucideProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <ellipse cx="7" cy="6.5" rx="4.5" ry="1.6" />
      <path d="M2.5 6.5 4 15.5c.3 1.6 5.7 1.6 6 0l1.5-9" />
      <path d="M3.3 10.5 10.7 10.5M5 8l1 7.5M9 8l-1 7.5" opacity="0.6" />
      <ellipse cx="17" cy="9" rx="4.5" ry="1.6" />
      <path d="M12.5 9 14 19c.3 1.6 5.7 1.6 6 0L21.5 9" />
      <path d="M15 10.5l1 8M19 10.5l-1 8" opacity="0.6" />
    </svg>
  );
}

const MAP = {
  mosque: MosqueIcon,
  drum: DrumIcon,
  landmark: Landmark,
  rings: RingsIcon,
  camera: Camera,
  utensils: UtensilsCrossed,
  cake: Cake,
  music: Music,
  car: Car,
  sparkles: Sparkles,
} satisfies Record<ProgrammeIcon | EventIcon, React.ComponentType<LucideProps>>;

export function StepIcon({ name, className }: { name: ProgrammeIcon | EventIcon; className?: string }) {
  const Icon = MAP[name];
  return <Icon className={className} strokeWidth={1.25} aria-hidden="true" />;
}
