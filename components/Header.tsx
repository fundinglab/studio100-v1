"use client";
import { useState } from "react";
import { content } from "@/data/content";

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-lg bg-white/70 dark:bg-dark/70 border-b border-black/5">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="/" className="font-display text-xl md:text-2xl font-bold tracking-tight">{content.brand}</a>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          {content.nav.map(n => <a key={n} href={`#${n.toLowerCase()}`} className="hover:text-primary transition">{n}</a>)}
          <div className="relative group">
            <button className="hover:text-primary transition">Services ↓</button>
            <div className="absolute top-full right-0 mt-2 w-72 bg-white shadow-2xl rounded-2xl p-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition">
              {content.servicesNav.map(s => (
                <a key={s.name} href="#services" className="block p-3 rounded-xl hover:bg-bg-soft">
                  <div className="font-semibold text-sm">{s.name}</div>
                  <div className="text-xs text-muted">{s.sub}</div>
                </a>
              ))}
            </div>
          </div>
        </nav>
        <a href="#kontakt" className="hidden md:inline-flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-primary-hover transition">
          Beratungsgespräch buchen →
        </a>
        <button onClick={()=>setOpen(!open)} className="md:hidden text-sm">MENU</button>
      </div>
      {open && (
        <div className="md:hidden bg-white border-t p-6 space-y-3 text-sm">
          {content.nav.map(n => <a key={n} href={`#${n.toLowerCase()}`} onClick={()=>setOpen(false)} className="block">{n}</a>)}
          <a href="#kontakt" onClick={()=>setOpen(false)} className="block bg-primary text-white text-center py-3 rounded-full font-semibold">Beratungsgespräch buchen</a>
        </div>
      )}
    </header>
  );
}
