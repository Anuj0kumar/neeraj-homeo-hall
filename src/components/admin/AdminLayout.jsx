import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Leaf,
  Package,
  FileBadge2,
  UserCheck,
  Store,
  ExternalLink,
  LogOut,
  RotateCcw,
} from 'lucide-react';
import { useHoldToConfirm } from '../../utils/motion';

export const ADMIN_TABS = [
  { id: 'stock', label: 'Manage Weekly Stock', shortLabel: 'Weekly Stock', Icon: Package },
  { id: 'licence', label: 'Manage Licence Details', shortLabel: 'Licence', Icon: FileBadge2 },
  { id: 'pharmacist', label: 'Manage Pharmacist Info', shortLabel: 'Pharmacist', Icon: UserCheck },
  { id: 'shop', label: 'Manage Shop Info', shortLabel: 'Shop Info', Icon: Store },
];

export function AdminLayout({ shop, activeTab, onTabChange, onLogout, onResetDemo, children }) {
  const navRef = useRef(null);
  const tabRefs = useRef({});
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, ready: false });

  // 9. Hold-to-confirm on Reset Demo button
  const resetHold = useHoldToConfirm(onResetDemo, 850);

  // 3. Tab pill glide measurement
  const updatePill = useCallback(() => {
    const activeEl = tabRefs.current[activeTab];
    if (!activeEl) return;
    setPillStyle({
      left: activeEl.offsetLeft,
      width: activeEl.offsetWidth,
      ready: true,
    });
  }, [activeTab]);

  useLayoutEffect(() => {
    updatePill();
  }, [updatePill]);

  useEffect(() => {
    window.addEventListener('resize', updatePill);
    return () => window.removeEventListener('resize', updatePill);
  }, [updatePill]);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
              <Leaf className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm sm:text-base font-extrabold text-slate-900 leading-tight">
                {shop.name}
              </p>
              <p className="text-[11px] font-semibold text-emerald-700 leading-tight">
                Admin Dashboard
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <ExternalLink className="h-3.5 w-3.5 text-emerald-600" />
              <span className="hidden sm:inline">View Public Site</span>
              <span className="sm:hidden">Site</span>
            </Link>

            {/* 9. Hold to confirm Reset Demo */}
            <button
              type="button"
              {...resetHold.bind}
              title="Press & hold to reset all data back to demo defaults"
              className="relative overflow-hidden inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:border-amber-300 hover:text-amber-800 transition-colors select-none"
            >
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 bg-amber-200/80 transition-none"
                style={{ width: `${resetHold.progress}%` }}
              />
              <span className="relative inline-flex items-center gap-1.5">
                <RotateCcw className={`h-3.5 w-3.5 ${resetHold.holding ? 'animate-spin' : ''}`} />
                <span className="hidden md:inline">
                  {resetHold.holding ? 'Hold to Reset...' : 'Reset Demo'}
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 transition-colors"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>

        {/* 3. Horizontal Tab Navigation with Gliding Pill */}
        <div className="border-t border-slate-100 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav
              ref={navRef}
              className="relative flex gap-1 overflow-x-auto table-scroll py-2"
              aria-label="Admin sections"
            >
              {pillStyle.ready && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2 bottom-2 rounded-lg bg-emerald-600 shadow-sm transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{ left: `${pillStyle.left}px`, width: `${pillStyle.width}px` }}
                />
              )}

              {ADMIN_TABS.map((tab) => {
                const { Icon } = tab;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[tab.id] = el;
                    }}
                    type="button"
                    onClick={() => onTabChange(tab.id)}
                    className={`relative z-10 inline-flex shrink-0 items-center gap-2 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors duration-200 ${
                      active
                        ? 'text-white'
                        : 'text-slate-600 hover:bg-emerald-50/70 hover:text-emerald-700'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="hidden sm:inline">{tab.label}</span>
                    <span className="sm:hidden">{tab.shortLabel}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {children}
      </main>
    </div>
  );
}
