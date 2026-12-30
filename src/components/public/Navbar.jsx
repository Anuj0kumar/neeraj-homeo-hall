import React, { useEffect, useState } from 'react';
import { Menu, X, Leaf, MessageCircle } from 'lucide-react';
import { buildWhatsAppLink } from '../../utils/format';

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'stock', label: 'Weekly Stock', href: '#stock' },
  { id: 'compliance', label: 'Licence & Pharmacist', href: '#compliance' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Navbar({ shop }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  const waUrl = buildWhatsAppLink(
    shop.whatsapp,
    `Hello ${shop.name}, I would like to inquire about homeopathic medicine availability.`
  );

  // Scroll-spy active section tracking
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-22% 0px -60% 0px', threshold: [0.05, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));

    const handleScroll = () => {
      if (window.scrollY < 80) {
        setActiveId('home');
      } else if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 60
      ) {
        setActiveId('contact');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md no-print">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Brand (click returns to top/home) */}
        <a href="#home" className="flex items-center gap-2.5 group min-w-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-teal-600 text-white shadow-sm group-hover:shadow-md transition-shadow">
            <Leaf className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-base sm:text-lg font-extrabold tracking-tight text-slate-900 leading-tight">
              {shop.name}
            </p>
            <p className="hidden lg:block truncate text-[11px] font-medium text-emerald-700 leading-tight">
              Licensed Homeopathic Pharmacy
            </p>
          </div>
        </a>

        {/* Desktop & Tablet Nav */}
        <div className="hidden md:flex items-center gap-1 lg:gap-2">
          <nav className="flex items-center gap-0.5 lg:gap-1" aria-label="Primary">
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative whitespace-nowrap rounded-lg px-2.5 lg:px-3 py-2 text-sm transition-colors ${
                    isActive
                      ? 'font-semibold text-emerald-700 bg-emerald-50/70'
                      : 'font-medium text-slate-600 hover:bg-emerald-50/50 hover:text-emerald-700'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-2.5 -bottom-0.5 h-0.5 rounded-full bg-emerald-600"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Single Standout Primary CTA */}
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-emerald-600 px-3.5 lg:px-4 py-2 text-xs lg:text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 transition-colors"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span>WhatsApp</span>
          </a>
        </div>

        {/* Mobile Menu Button (44x44px minimum tap target) */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-slate-700 hover:bg-slate-100 md:hidden transition-transform active:scale-95"
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Origin-aware Mobile Drawer (44px+ tap targets) */}
      {mobileOpen && (
        <div className="border-t border-slate-100 bg-white shadow-lg md:hidden animate-origin-menu">
          <nav className="mx-auto max-w-7xl space-y-1 px-4 py-3" aria-label="Mobile">
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center justify-between rounded-xl px-3.5 py-2 text-sm transition-colors ${
                    isActive
                      ? 'bg-emerald-50 font-semibold text-emerald-700'
                      : 'font-medium text-slate-700 hover:bg-emerald-50/70 hover:text-emerald-700'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="h-2 w-2 rounded-full bg-emerald-600" aria-hidden="true" />
                  )}
                </a>
              );
            })}
            <div className="pt-2 mt-2 border-t border-slate-100">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                Message on WhatsApp
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
