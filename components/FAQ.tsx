"use client";
import { useState } from "react";
import { content } from "@/data/content";

export default function FAQ() {
  const [open, setOpen] = useState<number|null>(0);
  return (
    <section className="py-20 md:py-32">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12 fade-up">
          <h2 className="font-display text-3xl md:text-5xl font-extrabold mb-6">
            {content.faq.h2a} <span className="gradient-text">{content.faq.h2b}</span>
          </h2>
          <p className="opacity-70">{content.faq.p}</p>
        </div>
        <div className="space-y-3">
          {content.faq.items.map((it,i) => (
            <div key={i} className="rounded-2xl border border-current/10 bg-bg-soft overflow-hidden">
              <button onClick={()=>setOpen(open===i?null:i)} className="w-full text-left p-5 flex items-center justify-between font-semibold">
                <span>{it.q}</span>
                <span className="text-primary text-xl">{open===i?"−":"+"}</span>
              </button>
              {open===i && <div className="px-5 pb-5 opacity-70">{it.a}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
