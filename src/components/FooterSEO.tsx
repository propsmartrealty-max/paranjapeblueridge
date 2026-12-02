import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

const CORE_FOOTER_LINKS = [
  { href: '/paranjape-blue-ridge-promenade-hinjewadi-pune', label: 'Promenade Residences (3 & 4 BHK)' },
  { href: '/paranjape-blue-ridge-the-altius-hinjewadi-pune', label: 'The Altius (3 & 4 BHK Riverside)' },
  { href: '/paranjape-blue-ridge-41-hinjewadi-pune', label: 'Ridges 41 (2 & 3 BHK Smart Homes)' },
  { href: '/paranjape-blue-ridge-price-list-and-cost-sheet-2026', label: 'Price List & Cost Sheet 2026' },
  { href: '/paranjape-blue-ridge-floor-plans-and-layouts-pdf', label: 'Floor Plans & Carpet Area Layouts' },
  { href: '/blue-ridge/ongoing-projects', label: 'Ongoing Projects & Clusters' },
  { href: '/construction-updates', label: 'Construction & RERA Updates' },
  { href: '/hinjewadi-micro-market', label: 'Hinjewadi Phase 1 Micro-Market' },
  { href: '/nri-investment', label: 'NRI Investment Desk' },
  { href: '/why-paranjape', label: 'About Paranjape Schemes (PSCL)' },
];

export default function FooterSEO() {

  return (
    <footer className="bg-white border-t-2 border-slate-200 pt-12 pb-8 px-4 relative overflow-hidden">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-10">
          
          {/* Column 1: Core SEO Text & Local Business Info */}
          <div className="lg:col-span-1 flex flex-col text-sm text-slate-600">
            <div className="flex items-center gap-2.5 bg-slate-50 py-1.5 px-3 rounded-xl border border-slate-200 w-fit mb-4 shadow-xs">
              <img 
                src="/assets/images/paranjape-official-logo.png" 
                alt="Paranjape Schemes" 
                width="120"
                height="24"
                loading="lazy"
                className="h-6 w-auto object-contain shrink-0"
              />
              <div className="h-4 w-px bg-slate-200 shrink-0"></div>
              <img 
                src="/assets/images/blue-ridge-official-logo.png" 
                alt="Paranjape Blue Ridge" 
                width="31"
                height="24"
                loading="lazy"
                className="h-6 w-auto object-contain shrink-0"
              />
            </div>
            <p className="mb-4 leading-relaxed font-medium text-slate-700">
              <strong>Paranjape Schemes (Construction) Limited</strong> presents <strong>Paranjape Blue Ridge Hinjewadi Phase 1</strong>, Pune's landmark 138-acre integrated sovereign township. Explore luxury riverfront and golf-facing 2 BHK, 3 BHK, 4 BHK, and Duplex penthouses across <strong>Promenade Residences</strong>, <strong>The Altius</strong>, and <strong>Ridges 41</strong>.
            </p>
            
            <address className="not-italic flex flex-col gap-3 text-xs mb-6 text-slate-700">
              <div className="flex items-start gap-2">
                <MapPin size={16} className="text-[#785415] shrink-0 mt-0.5" />
                <span className="font-medium">Paranjape Blue Ridge Township, Near Rajiv Gandhi Infotech Park, Phase 1, Hinjewadi, Pune, Maharashtra 411057</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} className="text-[#785415] shrink-0" />
                <span className="font-mono font-bold">+91-20-67210000</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} className="text-[#785415] shrink-0" />
                <span className="font-mono font-bold">sales@paranjapeschemes.in</span>
              </div>
            </address>

            <a href="/insights" className="inline-block mt-1 text-[#785415] hover:text-[#070D1A] transition-colors uppercase tracking-widest font-bold text-[11px] font-mono no-underline">
              Read Paranjape Real Estate Market Insights →
            </a>
          </div>

          {/* Column 2: Google Maps Integration */}
          <div className="lg:col-span-1 border-2 border-slate-200 rounded-2xl overflow-hidden h-64 shadow-sm">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3781.9324673824555!2d73.73468507612711!3d18.57708576744837!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bbc655555555%3A0xcab5d8a0f9f300b!2sBlue%20Ridge%20Township!5e0!3m2!1sen!2sin!4v1709825400000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Paranjape Blue Ridge Hinjewadi Map Location"
            ></iframe>
          </div>

          {/* Column 3: Core Residences & Buyer Guides */}
          <div className="lg:col-span-1 flex flex-col">
            <h3 className="text-[#070D1A] text-xs uppercase tracking-widest mb-4 font-bold border-b border-slate-200 pb-2 font-mono">
              Residences &amp; Buyer Guides
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 list-none p-0 m-0">
              {CORE_FOOTER_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-slate-700 hover:text-[#785415] transition-colors text-xs font-semibold no-underline py-1 inline-block"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Absolute bottom SEO string & Sitemap Link */}
        <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center text-[11px] text-slate-600 gap-4 font-sans font-medium">
          <p className="text-center sm:text-left">
            Paranjape Blue Ridge • Hinjewadi Phase 1, Pune • 138-Acre Integrated Township • MahaRERA Certified
          </p>
          <div className="flex gap-1 sm:gap-2 shrink-0 flex-wrap justify-center font-mono">
            <a href="/blue-ridge-public-school" className="text-[#785415] hover:text-[#070D1A] transition-colors uppercase tracking-widest font-bold no-underline py-2.5 px-2 min-h-[44px] inline-flex items-center">ICSE School</a>
            <span className="text-slate-400 self-center">|</span>
            <a href="/blue-ridge-golf-course" className="text-[#785415] hover:text-[#070D1A] transition-colors uppercase tracking-widest font-bold no-underline py-2.5 px-2 min-h-[44px] inline-flex items-center">9-Hole Golf</a>
            <span className="text-slate-400 self-center">|</span>
            <a href="/blue-ridge-boat-club" className="text-[#785415] hover:text-[#070D1A] transition-colors uppercase tracking-widest font-bold no-underline py-2.5 px-2 min-h-[44px] inline-flex items-center">Boat Club</a>
            <span className="text-slate-400 self-center">|</span>
            <a href="/blue-ridge-sez-tech-park" className="text-[#785415] hover:text-[#070D1A] transition-colors uppercase tracking-widest font-bold no-underline py-2.5 px-2 min-h-[44px] inline-flex items-center">IT SEZ</a>
            <span className="text-slate-400 self-center">|</span>
            <a href="/hinjewadi-micro-market" className="text-[#785415] hover:text-[#070D1A] transition-colors uppercase tracking-widest font-bold no-underline py-2.5 px-2 min-h-[44px] inline-flex items-center">Hinjewadi Guide</a>
            <span className="text-slate-400 self-center">|</span>
            <a href="/blue-ridge/ongoing-projects" className="text-[#785415] hover:text-[#070D1A] transition-colors uppercase tracking-widest font-bold no-underline py-2.5 px-2 min-h-[44px] inline-flex items-center">Active Clusters</a>
            <span className="text-slate-400 self-center">|</span>
            <a href="/construction-updates" className="text-[#785415] hover:text-[#070D1A] transition-colors uppercase tracking-widest font-bold no-underline py-2.5 px-2 min-h-[44px] inline-flex items-center">Construction</a>
            <span className="text-slate-400 self-center">|</span>
            <a href="/nri-investment" className="text-[#785415] hover:text-[#070D1A] transition-colors uppercase tracking-widest font-bold no-underline py-2.5 px-2 min-h-[44px] inline-flex items-center">NRI Desk</a>
            <span className="text-slate-400 self-center">|</span>
            <a href="/directory" className="text-[#785415] hover:text-[#070D1A] transition-colors uppercase tracking-widest font-bold no-underline py-2.5 px-2 min-h-[44px] inline-flex items-center">Directory</a>
            <span className="text-slate-400 self-center">|</span>
            <a href="/html-sitemap" className="text-[#785415] hover:text-[#070D1A] transition-colors uppercase tracking-widest font-bold no-underline py-2.5 px-2 min-h-[44px] inline-flex items-center">HTML Sitemap</a>
          </div>
        </div>

        {/* MahaRERA Statutory Compliance & Legal Links */}
        <div className="pt-4 mt-4 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center text-[10px] text-slate-600 gap-3">
          <p className="text-center sm:text-left max-w-2xl leading-relaxed">
            <strong>MahaRERA Registration Details:</strong> Promenade Residences: <strong>P52100055581</strong> | The Altius: <strong>P52100078116</strong> | Ridges 41: <strong>P52100000054</strong>. Project details available at <a href="https://maharera.maharerait.gov.in" target="_blank" rel="noopener noreferrer" className="text-[#785415] underline">maharera.maharerait.gov.in</a>. Managed by authorized channel partner Propsmart Realty. Conceptual images for illustration only.
          </p>
          <div className="flex gap-2 shrink-0 font-mono text-[10px] uppercase tracking-wider">
            <a href="/privacy-policy" className="text-slate-600 hover:text-[#785415] transition-colors no-underline py-2.5 px-2 min-h-[44px] inline-flex items-center">Privacy Policy</a>
            <span className="self-center">•</span>
            <a href="/terms" className="text-slate-600 hover:text-[#785415] transition-colors no-underline py-2.5 px-2 min-h-[44px] inline-flex items-center">Terms & Conditions</a>
            <span className="self-center">•</span>
            <a href="/disclaimer" className="text-slate-600 hover:text-[#785415] transition-colors no-underline py-2.5 px-2 min-h-[44px] inline-flex items-center">Disclaimer</a>
            <span className="self-center">•</span>
            <a href="/html-sitemap" className="text-slate-600 hover:text-[#785415] transition-colors no-underline py-2.5 px-2 min-h-[44px] inline-flex items-center">Sitemap</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
