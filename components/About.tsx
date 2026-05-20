import { content } from "@/data/content";

export default function About() {
  return (
    <section id="ueber-uns" className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="fade-up">
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">{content.about.kicker}</span>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold mt-4 mb-6">
            {content.about.h2a} <span className="gradient-text">{content.about.h2b}</span>
          </h2>
          <p className="opacity-70 mb-4">{content.about.p1}</p>
          <p className="opacity-70 mb-6">{content.about.p2}</p>
          <p className="font-semibold">{content.about.address}</p>
        </div>
        <div className="aspect-[4/3] rounded-3xl bg-gradient-to-br from-primary/20 via-primary/5 to-transparent border border-current/5 flex items-center justify-center relative overflow-hidden">
          <svg className="w-24 h-24 opacity-30" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L4 6v6c0 5.5 3.8 10.7 8 12 4.2-1.3 8-6.5 8-12V6l-8-4z"/></svg>
          <span className="absolute bottom-3 right-3 text-[10px] uppercase opacity-40 tracking-widest">[Region Map Placeholder]</span>
        </div>
      </div>
    </section>
  );
}
