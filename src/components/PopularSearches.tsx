import React from 'react';
import { getPopularSearchSections } from '@/data/seo-matrix';
import { LayoutGrid, TrendingUp, Cpu, Landmark, Building2, Trees } from 'lucide-react';

export default function PopularSearches() {
  const sectionsData = getPopularSearchSections();

  const icons = [Cpu, TrendingUp, LayoutGrid, Landmark, Trees, Building2];

  const sections = sectionsData.map((s, idx) => ({
    ...s,
    links: s.links.slice(0, 4),
    icon: icons[idx % icons.length]
  }));

  return (
    <nav aria-label="Township & Micro-Market Guides" className="bg-[#070D1A] py-12 sm:py-14 border-t border-gold/15">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-gold font-bold tracking-[5px] uppercase text-[10px] block mb-2 font-mono">Township &amp; Micro-Market Guides</span>
            <h2 className="text-2xl sm:text-3xl font-serif text-warm-white font-bold">Explore <span className="italic font-normal text-gold">Paranjape Blue Ridge</span></h2>
          </div>
          <div className="flex gap-4 text-xs font-mono">
            <a href="/html-sitemap" className="text-gold hover:underline no-underline">View Full Township Index →</a>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {sections.map((section, idx) => (
            <div key={idx} className="space-y-3">
              <div className="flex items-center gap-2 text-gold">
                 <section.icon size={15} />
                 <h3 className="text-[10px] font-bold uppercase tracking-widest font-mono text-warm-white/90">{section.title}</h3>
              </div>
              <ul className="space-y-2 list-none p-0 m-0">
                {section.links.map((link, lIdx) => (
                  <li key={lIdx}>
                    <a 
                      href={`/${link.slug}`} 
                      className="text-[11px] text-slate-300 hover:text-gold transition-colors block leading-snug no-underline"
                      title={link.title}
                    >
                      {link.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
}
