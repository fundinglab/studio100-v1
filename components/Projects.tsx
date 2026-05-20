import { content } from "@/data/content";

export default function Projects() {
  return (
    <section id="referenzen" className="py-20 md:py-32 bg-bg-soft">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 fade-up">
          <h2 className="font-display text-3xl md:text-5xl font-extrabold mb-6">
            {content.projects.h2a} <span className="gradient-text">{content.projects.h2b}</span>
          </h2>
          <p className="max-w-2xl mx-auto opacity-70">{content.projects.p}</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {content.projects.items.map((p,i) => (
            <div key={i} className="group rounded-3xl overflow-hidden bg-white shadow-lg hover:shadow-2xl transition fade-up" style={{animationDelay:`${i*0.1}s`}}>
              <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-primary/30 via-primary/10 to-transparent flex items-center justify-center">
                <svg className="w-20 h-20 opacity-30" viewBox="0 0 24 24" fill="currentColor"><path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/></svg>
                <span className="absolute top-4 left-4 text-xs font-bold bg-primary text-white px-3 py-1 rounded-full">{p.tag}</span>
                <span className="absolute bottom-3 right-3 text-[10px] uppercase opacity-40 tracking-widest">[Image Placeholder]</span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-bold mb-2">{p.name}</h3>
                <p className="text-sm opacity-70 mb-4">{p.desc}</p>
                <a href="#" className="text-sm font-semibold text-primary">Live ansehen →</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
