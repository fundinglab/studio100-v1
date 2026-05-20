import { content } from "@/data/content";

export default function LogoMarquee() {
  const logos = [...content.logoWall, ...content.logoWall];
  return (
    <section className="py-12 md:py-16 overflow-hidden border-y border-current/5">
      <p className="text-center text-sm opacity-50 mb-8">{content.logoWall.length}+ Unternehmen aus der Region vertrauen uns</p>
      <div className="marquee-track">
        {logos.map((l,i) => (
          <div key={i} className="flex-shrink-0 font-display text-2xl opacity-40 hover:opacity-80 transition">{l}</div>
        ))}
      </div>
    </section>
  );
}
