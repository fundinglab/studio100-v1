import { content } from "@/data/content";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-32 bg-bg-soft">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 fade-up">
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">{content.testimonials.kicker}</span>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold mt-4 mb-6">
            {content.testimonials.h2a} <span className="gradient-text">{content.testimonials.h2b}</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {content.testimonials.items.map((t,i) => (
            <div key={i} className="p-8 rounded-3xl bg-white shadow-lg fade-up" style={{animationDelay:`${i*0.1}s`}}>
              <div className="text-primary text-xl mb-4">★★★★★</div>
              <p className="opacity-80 mb-6 leading-relaxed">"{t.quote}"</p>
              <div className="flex items-center gap-3 pt-4 border-t border-current/10">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">{t.name.charAt(0)}</div>
                <div>
                  <div className="font-bold text-sm">{t.name}</div>
                  <div className="text-xs opacity-60">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
