import React from 'react';
import { getRelatedPseoLinks } from '@/data/seo-matrix';
import { Link2 } from 'lucide-react';

interface RelatedSearchesMeshProps {
  currentSlug: string;
  silo: string;
}

export default function RelatedSearchesMesh({ currentSlug, silo }: RelatedSearchesMeshProps) {
  const relatedLinks = getRelatedPseoLinks(currentSlug, silo, 10);

  if (relatedLinks.length === 0) return null;

  return (
    <section className="bg-[#FAF9F6] py-16 border-t border-slate-200">
      <div className="container max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-3 mb-8 border-b border-slate-200 pb-4">
          <Link2 className="text-[#B88E3E]" size={20} />
          <h3 className="text-xl font-serif text-[#070D1A] font-bold">Popular Real Estate Searches in Pune West</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4">
          {relatedLinks.map((link) => (
            <a 
              key={link.slug} 
              href={`/${link.slug}`}
              className="text-xs font-sans text-slate-600 hover:text-[#B88E3E] transition-colors flex items-center gap-2 group no-underline"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-slate-300 group-hover:bg-[#B88E3E] transition-colors shrink-0"></span>
              <span className="line-clamp-1">{link.intent}</span>
            </a>
          ))}
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono">
          <span className="text-slate-500 uppercase tracking-wider font-bold">Core Township Pillars:</span>
          <a href="/" className="text-[#785415] hover:underline font-bold no-underline">Paranjape Blue Ridge Home</a>
          <a href="/paranjape-blue-ridge-promenade-hinjewadi-pune" className="text-[#785415] hover:underline font-bold no-underline">Promenade Residences</a>
          <a href="/paranjape-blue-ridge-the-altius-hinjewadi-pune" className="text-[#785415] hover:underline font-bold no-underline">The Altius</a>
          <a href="/paranjape-blue-ridge-41-hinjewadi-pune" className="text-[#785415] hover:underline font-bold no-underline">Ridges 41</a>
          <a href="/why-paranjape" className="text-[#785415] hover:underline font-bold no-underline">Paranjape Schemes (PSCL)</a>
          <a href="/blue-ridge-sez-tech-park" className="text-[#785415] hover:underline font-bold no-underline">IT SEZ Tech Park</a>
          <a href="/hinjewadi-micro-market" className="text-[#785415] hover:underline font-bold no-underline">Hinjewadi Phase 1</a>
          <a href="/nri-investment" className="text-[#785415] hover:underline font-bold no-underline">NRI Desk</a>
        </div>
      </div>
    </section>
  );
}
