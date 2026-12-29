import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, LockKeyhole, Leaf } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Licence & Pharmacist', href: '#compliance' },
  { label: 'Weekly Stock', href: '#stock' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ shop }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md no-print">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#home" className="flex items-center gap-2.5 group min-w-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-teal-600 text-white shadow-sm group-hover:shadow-md transition-shadow">
            <Leaf className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-base sm:text-lg font-extrabold tracking-tight text-slate-900 leading-tight">
              {shop.name}
            </p>
            <p className="hidden sm:block truncate text-[11px] font-medium text-emerald-700 leading-tight">
              Licensed Homeopathic Pharmacy
            </p>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
            >
              {item.label}
            </a>
          ))}
          <span className="mx-2 h-5 w-px bg-slate-200" aria-hidden="true" />
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-500 hover:border-emerald-200 hover:bg-emerald-50/70 hover:text-emerald-700 transition-colors"
          >
            <LockKeyhole className="h-3.5 w-3.5" />
            Admin Panel
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-100 bg-white md:hidden">
          <nav className="mx-auto max-w-7xl space-y-1 px-4 py-3" aria-label="Mobile">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-700"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2 mt-2 border-t border-slate-100">
              <Link
                to="/admin"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
              >
                <LockKeyhole className="h-4 w-4" />
                Admin Panel
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
