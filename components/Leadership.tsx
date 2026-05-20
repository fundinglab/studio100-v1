import { content } from "@/data/content";

export default function Leadership() {
  return (
    <section className="py-20 md:py-32 bg-bg-soft">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 fade-up">
          <h2 className="font-display text-3xl md:text-5xl font-extrabold mb-6">
            {content.leadership.h2a} <span className="gradient-text">{content.leadership.h2b}</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="aspect-[4/3] rounded-3xl bg-gradient-to-br from-primary/20 to-transparent border border-current/10 flex items-center justify-center relative"><svg className="w-24 h-24 opacity-30" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8" r="4"/><path d="M12 14c-4 0-8 2-8 6v2h16v-2c0-4-4-6-8-6z"/></svg><span className="absolute bottom-3 right-3 text-[10px] uppercase opacity-40 tracking-widest">[Portrait Placeholder]</span></div>
          <div>
            <h3 className="font-display text-2xl font-bold mb-2">{content.leadership.names}</h3>
            <p className="text-sm text-primary font-semibold mb-6 uppercase tracking-widest">{content.leadership.role}</p>
            {content.leadership.ps.map((p,i) => <p key={i} className="opacity-70 mb-4">{p}</p>)}
          </div>
        </div>
      </div>
    </section>
  );
}
