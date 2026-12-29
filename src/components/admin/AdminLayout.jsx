import React from 'react';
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

export const ADMIN_TABS = [
  { id: 'stock', label: 'Manage Weekly Stock', shortLabel: 'Weekly Stock', Icon: Package },
  { id: 'licence', label: 'Manage Licence Details', shortLabel: 'Licence', Icon: FileBadge2 },
  { id: 'pharmacist', label: 'Manage Pharmacist Info', shortLabel: 'Pharmacist', Icon: UserCheck },
  { id: 'shop', label: 'Manage Shop Info', shortLabel: 'Shop Info', Icon: Store },
];

export function AdminLayout({ shop, activeTab, onTabChange, onLogout, onResetDemo, children }) {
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
            <button
              type="button"
              onClick={onResetDemo}
              title="Reset all data back to initial demo defaults"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:border-amber-300 hover:bg-amber-50 hover:text-amber-800 transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Reset Demo</span>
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

        {/* Horizontal Tab Navigation */}
        <div className="border-t border-slate-100 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav
              className="flex gap-1 overflow-x-auto table-scroll py-2"
              aria-label="Admin sections"
            >
              {ADMIN_TABS.map((tab) => {
                const { Icon } = tab;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => onTabChange(tab.id)}
                    className={`inline-flex shrink-0 items-center gap-2 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                      active
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'text-slate-600 hover:bg-emerald-50 hover:text-emerald-700'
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
