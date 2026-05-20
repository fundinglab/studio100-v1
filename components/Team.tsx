import { content } from "@/data/content";

const Card = ({ m }: { m: any }) => (
  <div className="group">
    <div className="aspect-[3/4] rounded-2xl bg-gradient-to-br from-primary/20 to-transparent border border-current/10 mb-4 flex items-center justify-center relative">
      <svg className="w-16 h-16 opacity-30" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8" r="4"/><path d="M12 14c-4 0-8 2-8 6v2h16v-2c0-4-4-6-8-6z"/></svg>
      <span className="absolute bottom-2 right-2 text-[9px] uppercase opacity-40 tracking-widest">[Photo]</span>
    </div>
    <h4 className="font-display font-bold text-lg">{m.name}</h4>
    <p className="text-sm opacity-60">{m.role}</p>
  </div>
);

export default function Team() {
  return (
    <section id="team" className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 fade-up">
          <h3 className="font-display text-3xl md:text-5xl font-extrabold mb-6 max-w-3xl">
            {content.team.h3a} <span className="gradient-text">{content.team.h3b}</span>
          </h3>
          <p className="max-w-2xl opacity-70">{content.team.intro}</p>
        </div>
        <div className="mb-4 text-sm uppercase tracking-widest opacity-50">Kernteam</div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {content.team.core.map((m,i)=><Card key={i} m={m}/>)}
        </div>
        <div className="mb-4 text-sm uppercase tracking-widest opacity-50">Projektpartner</div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {content.team.partners.map((m,i)=><Card key={i} m={m}/>)}
        </div>
      </div>
    </section>
  );
}
