import { content } from "@/data/content";

const ICONS = {
  webmax: (<svg className="w-12 h-12" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="6" y="10" width="36" height="28" rx="3"/><path d="M6 18h36M12 14h2M16 14h2"/></svg>),
  hire: (<svg className="w-12 h-12" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="24" cy="18" r="6"/><path d="M12 38c0-6 5-10 12-10s12 4 12 10"/></svg>),
  grow: (<svg className="w-12 h-12" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M8 36l8-8 6 6 14-14M30 20h8v8"/></svg>),
};

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 fade-up">
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">{content.servicesSection.kicker}</span>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold mt-4 mb-6">
            {content.servicesSection.h2a} <span className="gradient-text">{content.servicesSection.h2b}</span>
          </h2>
          <p className="max-w-2xl mx-auto opacity-70">{content.servicesSection.p}</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {content.servicesSection.cards.map((card,i) => (
            <div key={i} className="group p-8 rounded-3xl bg-bg-soft hover:bg-white hover:shadow-2xl transition border border-current/5 fade-up" style={{animationDelay:`${i*0.1}s`}}>
              <div className="mb-6 text-primary">{ICONS[card.img as keyof typeof ICONS]}</div>
              <div className="text-xs font-semibold text-primary mb-2 uppercase tracking-widest">{card.tag}</div>
              <h3 className="font-display text-2xl font-bold mb-4">{card.title}</h3>
              <p className="opacity-70 mb-6">{card.desc}</p>
              <a href="#kontakt" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all">Mehr erfahren →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
