import { content } from "@/data/content";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse"/>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" style={{animationDelay:"1s"}}/>
      </div>
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="fade-up">
          <span className="inline-block text-sm font-semibold text-primary mb-4">{content.hero.kicker}</span>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight mb-6">
            {content.hero.h1.split(". ").map((s,i,a) => (
              <span key={i}>{s}{i<a.length-1?".":""}<br/></span>
            ))}
          </h1>
          <p className="text-lg opacity-70 mb-8 max-w-xl">{content.hero.p}</p>
          <div className="flex flex-wrap gap-4">
            <a href="#kontakt" className="bg-primary text-white px-7 py-4 rounded-full font-semibold hover:bg-primary-hover transition glow inline-flex items-center gap-2">
              {content.hero.cta} →
            </a>
            <a href="#testimonials" className="border border-current/20 px-7 py-4 rounded-full font-semibold hover:border-primary hover:text-primary transition">
              {content.hero.cta2}
            </a>
          </div>
        </div>
        <div className="relative aspect-video rounded-3xl overflow-hidden bg-gradient-to-br from-primary/20 via-primary/5 to-transparent glow border border-current/10 flex items-center justify-center">
          <svg className="w-full h-full" viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="currentColor" stopOpacity="0.3"/>
                <stop offset="100%" stopColor="currentColor" stopOpacity="0.05"/>
              </linearGradient>
            </defs>
            <rect width="600" height="400" fill="url(#g)"/>
            <circle cx="300" cy="200" r="60" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.4">
              <animate attributeName="r" from="40" to="80" dur="3s" repeatCount="indefinite"/>
              <animate attributeName="opacity" from="0.6" to="0" dur="3s" repeatCount="indefinite"/>
            </circle>
            <polygon points="300,170 330,220 270,220" fill="currentColor" opacity="0.8"/>
          </svg>
          <span className="absolute bottom-4 left-4 text-xs uppercase tracking-widest opacity-50">[Hero Video Placeholder]</span>
        </div>
      </div>
    </section>
  );
}
