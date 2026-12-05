"use client";

import React from "react";
import { ExternalLink, Globe } from "lucide-react";

const clients = [
  { title: "El Delta", url: "https://eldelta-woad.vercel.app/#top" },
  { title: "Global Consultant", url: "https://global-consultant-phi.vercel.app/" },
  { title: "EgySolar", url: "https://egysolar.vercel.app/" },
  { title: "BGAD", url: "https://bgad.vercel.app/" },
  { title: "KH Portfolio", url: "https://khportofolio-six.vercel.app/" },
];

export const ClientWebsites: React.FC = () => (
  <section id="clients" className="relative py-20 bg-[#050816] overflow-hidden">
    <div className="max-w-5xl mx-auto px-6 relative z-10">
      <div className="text-center mb-12">
        <h2 className="text-xs font-mono uppercase tracking-widest text-primary mb-2 font-bold">
          CLIENT WORK // أعمال العملاء
        </h2>
        <h3 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Client Websites</h3>
        <p className="text-xs font-mono text-white/40 mt-2">Front-end work built for clients.</p>
        <div className="w-12 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {clients.map((c) => (
          <div key={c.title} className="glass-panel p-6 rounded-2xl border border-white/10 bg-white/2 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="p-2.5 rounded-lg border border-primary/20 bg-primary/5 text-primary"><Globe size={18} /></span>
              <span className="px-2.5 py-1 rounded-md border border-white/10 text-[9px] font-mono uppercase tracking-widest text-white/60">Client work</span>
            </div>
            <h4 className="text-lg font-bold text-white">{c.title}</h4>
            <a
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto flex items-center justify-center gap-2 py-2.5 rounded-xl border border-primary/30 bg-primary/10 text-primary text-xs font-mono hover:bg-primary/20 transition-colors"
            >
              <ExternalLink size={13} /> Visit site
            </a>
          </div>
        ))}
      </div>
    </div>
  </section>
);
