import { content } from "@/data/content";

export default function Footer() {
  return (
    <>
      <section id="kontakt" className="py-20 md:py-32 bg-dark text-white relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/2 left-1/2 w-[800px] h-[800px] -translate-x-1/2 -translate-y-1/2 bg-primary/20 rounded-full blur-3xl"/>
        </div>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-display text-4xl md:text-6xl font-extrabold mb-6">{content.ctaFinal.h2}</h2>
          <p className="text-lg opacity-80 mb-8 max-w-2xl mx-auto">{content.ctaFinal.p}</p>
          <a href="#" className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-full font-semibold text-lg transition glow">
            Beratungsgespräch buchen →
          </a>
          <p className="text-sm opacity-60 mt-4">{content.ctaFinal.sub}</p>
        </div>
      </section>
      <footer className="bg-dark-2 text-white py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="font-display text-xl font-bold">{content.brand}</div>
          <div className="flex gap-6 text-sm opacity-70">
            {content.footer.links.map(l => <a key={l} href="#" className="hover:opacity-100 transition">{l}</a>)}
          </div>
          <div className="text-sm opacity-50">{content.footer.copyright}</div>
        </div>
      </footer>
    </>
  );
}
