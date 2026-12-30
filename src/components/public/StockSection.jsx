import React, { useEffect, useMemo, useState } from 'react';
import {
  Search,
  Printer,
  Download,
  Check,
  CalendarClock,
  SlidersHorizontal,
  PackageSearch,
  X,
  Building,
  MessageCircle,
} from 'lucide-react';
import { StatusBadge } from '../ui/StatusBadge';
import { FilterSelect } from '../ui/FilterSelect';
import { PrintHeader } from './PrintHeader';
import { buildWhatsAppLink, formatCurrency, formatDisplayDate } from '../../utils/format';
import { exportStockToCsv } from '../../utils/csv';
import { STOCK_STATUSES } from '../../data/defaultData';

const BRAND_PILL_STYLES = {
  SBL: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  'Dr. Reckeweg': 'bg-teal-50 text-teal-800 border-teal-200',
  Schwabe: 'bg-sky-50 text-sky-800 border-sky-200',
  "Bakson's": 'bg-indigo-50 text-indigo-800 border-indigo-200',
};

export function StockSection({ shop, stockMeta, medicines }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedPotency, setSelectedPotency] = useState('All');
  const [showHospitalColumns, setShowHospitalColumns] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [skeletonLoading, setSkeletonLoading] = useState(true);
  const [exportState, setExportState] = useState('idle'); // 'idle' | 'progress' | 'done'

  // 2. Skeleton handoff on initial render
  useEffect(() => {
    const timer = setTimeout(() => setSkeletonLoading(false), 320);
    return () => clearTimeout(timer);
  }, []);

  const brandOptions = useMemo(() => {
    const unique = Array.from(
      new Set(medicines.map((m) => m.brand).filter(Boolean))
    ).sort((a, b) => a.localeCompare(b));
    return unique;
  }, [medicines]);

  const potencyOptions = useMemo(() => {
    const preferredOrder = ['30C', '200C', '1M', 'Mother Tincture', 'Syrup', 'Drops', 'Tablets'];
    const present = new Set(medicines.map((m) => m.potencyForm).filter(Boolean));
    return preferredOrder.filter((p) => present.has(p));
  }, [medicines]);

  const filteredMedicines = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return medicines.filter((m) => {
      const matchesBrand = selectedBrand === 'All' || m.brand === selectedBrand;
      const matchesStatus = selectedStatus === 'All' || m.status === selectedStatus;
      const matchesPotency = selectedPotency === 'All' || m.potencyForm === selectedPotency;
      if (!matchesBrand || !matchesStatus || !matchesPotency) return false;
      if (!q) return true;
      return [m.name, m.genericName, m.potencyForm, m.brand, m.manufacturer, m.packSize]
        .filter(Boolean)
        .some((field) => field.toLowerCase().includes(q));
    });
  }, [medicines, searchQuery, selectedBrand, selectedStatus, selectedPotency]);

  const statusCounts = useMemo(() => {
    return medicines.reduce(
      (acc, m) => {
        acc[m.status] = (acc[m.status] || 0) + 1;
        return acc;
      },
      { 'In Stock': 0, 'Low Stock': 0, 'Out of Stock': 0 }
    );
  }, [medicines]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedBrand !== 'All' ||
    selectedStatus !== 'All' ||
    selectedPotency !== 'All';

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedBrand('All');
    setSelectedStatus('All');
    setSelectedPotency('All');
  };

  // 7. Button to progress for Export CSV
  const handleExportCsv = () => {
    if (exportState !== 'idle') return;
    setExportState('progress');
    setTimeout(() => {
      exportStockToCsv({
        shop,
        stockMeta,
        medicines: filteredMedicines,
        showHospitalColumns,
      });
      setExportState('done');
      setTimeout(() => setExportState('idle'), 1200);
    }, 450);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section
      id="stock"
      className="py-14 sm:py-16 lg:py-20 bg-slate-100 border-y border-slate-200/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Print-only Header */}
        <PrintHeader
          shop={shop}
          stockMeta={stockMeta}
          totalShown={filteredMedicines.length}
        />

        {/* Header & Meta */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 no-print">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700 border border-emerald-200 shadow-sm">
              <CalendarClock className="h-3.5 w-3.5" />
              Weekly Stock Information
            </div>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              Available Medicines &amp; Potencies
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Search real-time weekly stock by medicine name, potency, brand, or availability.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-xl border border-emerald-200/80 bg-white px-4 py-2.5 shadow-sm">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                {stockMeta.weekLabel}
              </p>
              <p className="text-sm font-bold text-slate-900">
                Last Updated: {formatDisplayDate(stockMeta.lastUpdated)}
              </p>
            </div>
            <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
                title="Print Weekly Stock List"
              >
                <Printer className="h-4 w-4 text-slate-500" />
                <span>Print</span>
              </button>
              <span className="my-1.5 w-px bg-slate-200" aria-hidden="true" />
              <button
                type="button"
                onClick={handleExportCsv}
                disabled={exportState === 'progress'}
                className="relative overflow-hidden inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs sm:text-sm font-semibold text-emerald-700 hover:bg-emerald-50 transition-all min-w-[118px] justify-center"
                title="Export CSV with Neeraj Homeo Hall header"
              >
                {exportState === 'progress' && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 bg-emerald-100/90 transition-all duration-500 w-full animate-pulse"
                  />
                )}
                <span className="relative inline-flex items-center gap-1.5">
                  {exportState === 'done' ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600" />
                      <span>Exported</span>
                    </>
                  ) : exportState === 'progress' ? (
                    <>
                      <span className="h-3.5 w-3.5 rounded-full border-2 border-emerald-600 border-t-transparent animate-spin" />
                      <span>Preparing...</span>
                    </>
                  ) : (
                    <>
                      <Download className="h-4 w-4" />
                      <span>Export CSV</span>
                    </>
                  )}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Summary pills */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5 no-print">
          <button
            type="button"
            onClick={() => setSelectedStatus('All')}
            className={`flex items-center justify-between rounded-xl border-[1.5px] px-4 py-3 text-left transition-all shadow-md shadow-slate-200/70 ${
              selectedStatus === 'All'
                ? 'border-emerald-500 bg-emerald-50/70 ring-1 ring-emerald-500/30'
                : 'border-slate-300/90 bg-white hover:border-slate-400'
            }`}
          >
            <span className="text-xs font-semibold text-slate-600">All Items</span>
            <span className="text-lg font-extrabold text-slate-900">{medicines.length}</span>
          </button>
          <button
            type="button"
            onClick={() => setSelectedStatus('In Stock')}
            className={`flex items-center justify-between rounded-xl border-[1.5px] px-4 py-3 text-left transition-all shadow-md shadow-slate-200/70 ${
              selectedStatus === 'In Stock'
                ? 'border-emerald-500 bg-emerald-50/70 ring-1 ring-emerald-500/30'
                : 'border-slate-300/90 bg-white hover:border-slate-400'
            }`}
          >
            <span className="text-xs font-semibold text-emerald-700">In Stock</span>
            <span className="text-lg font-extrabold text-emerald-700">
              {statusCounts['In Stock']}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setSelectedStatus('Low Stock')}
            className={`flex items-center justify-between rounded-xl border-[1.5px] px-4 py-3 text-left transition-all shadow-md shadow-slate-200/70 ${
              selectedStatus === 'Low Stock'
                ? 'border-amber-500 bg-amber-50/70 ring-1 ring-amber-500/30'
                : 'border-slate-300/90 bg-white hover:border-slate-400'
            }`}
          >
            <span className="text-xs font-semibold text-amber-700">Low Stock</span>
            <span className="text-lg font-extrabold text-amber-700">
              {statusCounts['Low Stock']}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setSelectedStatus('Out of Stock')}
            className={`flex items-center justify-between rounded-xl border-[1.5px] px-4 py-3 text-left transition-all shadow-md shadow-slate-200/70 ${
              selectedStatus === 'Out of Stock'
                ? 'border-rose-500 bg-rose-50/70 ring-1 ring-rose-500/30'
                : 'border-slate-300/90 bg-white hover:border-slate-400'
            }`}
          >
            <span className="text-xs font-semibold text-rose-700">Out of Stock</span>
            <span className="text-lg font-extrabold text-rose-700">
              {statusCounts['Out of Stock']}
            </span>
          </button>
        </div>

        {/* Filter Bar */}
        <div className="rounded-2xl border-[1.5px] border-slate-300/90 bg-white p-4 sm:p-5 shadow-md shadow-slate-300/60 mb-5 space-y-4 no-print">
          <div className="flex flex-col md:flex-row gap-3">
            {/* 1. Search expand */}
            <div
              className={`relative transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                searchFocused ? 'md:flex-[1.9]' : 'md:flex-[1.25]'
              }`}
            >
              <Search
                className={`pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 transition-all duration-200 ${
                  searchFocused ? 'text-emerald-600 scale-110' : 'text-slate-400'
                }`}
              />
              <input
                type="search"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search medicine, potency (30C, 200C, 1M, Syrup), brand, or generic name..."
                className={`w-full rounded-xl border py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 transition-all duration-300 ${
                  searchFocused
                    ? 'border-emerald-500 bg-white shadow-sm ring-2 ring-emerald-500/15'
                    : 'border-slate-200 bg-slate-50/70'
                }`}
              />
            </div>

            {/* Brand Filter */}
            <div className="md:flex-[0.65]">
              <FilterSelect
                value={selectedBrand}
                onChange={setSelectedBrand}
                ariaLabel="Filter by brand or manufacturer"
                options={[
                  { value: 'All', label: 'All Brands / Manufacturers' },
                  ...brandOptions.map((brand) => ({ value: brand, label: brand })),
                ]}
              />
            </div>

            {/* Status Filter */}
            <div className="md:flex-[0.6]">
              <FilterSelect
                value={selectedStatus}
                onChange={setSelectedStatus}
                ariaLabel="Filter by stock status"
                options={[
                  { value: 'All', label: 'All Stock Statuses' },
                  ...STOCK_STATUSES.map((status) => ({ value: status, label: status })),
                ]}
              />
            </div>
          </div>

          {/* Potency / Form Quick-Filter Chips */}
          {potencyOptions.length > 0 && (
            <div className="flex items-center gap-1.5 overflow-x-auto table-scroll pb-0.5">
              <span className="shrink-0 text-[11px] font-semibold uppercase tracking-wider text-slate-500 mr-1">
                Potency:
              </span>
              {['All', ...potencyOptions].map((potency) => {
                const active = selectedPotency === potency;
                return (
                  <button
                    key={potency}
                    type="button"
                    onClick={() => setSelectedPotency(potency)}
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                      active
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'border border-slate-200 bg-slate-50 text-slate-600 hover:border-emerald-300 hover:bg-emerald-50/70 hover:text-emerald-800'
                    }`}
                  >
                    {potency === 'All' ? 'All Forms' : potency}
                  </button>
                );
              })}
            </div>
          )}

          {/* 4. Toggle squash + Count */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3.5">
            <label className="inline-flex items-center gap-3 cursor-pointer select-none group">
              <button
                type="button"
                role="switch"
                aria-checked={showHospitalColumns}
                onClick={() => setShowHospitalColumns((prev) => !prev)}
                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-all duration-200 active:scale-95 ${
                  showHospitalColumns ? 'bg-emerald-600' : 'bg-slate-200 group-hover:bg-slate-300'
                }`}
              >
                <span
                  className={`inline-block h-[18px] w-[18px] group-active:w-[22px] transform rounded-full bg-white shadow transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                    showHospitalColumns
                      ? 'translate-x-[22px] group-active:translate-x-[18px]'
                      : 'translate-x-1'
                  }`}
                />
              </button>
              <span className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-700">
                <Building className="h-4 w-4 text-teal-600 shrink-0" />
                <span>Show Hospital Pharmacy Columns (Generic Name, PTR &amp; PTC)</span>
              </span>
            </label>

            <div className="flex items-center gap-3 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <SlidersHorizontal className="h-3.5 w-3.5" />
                Showing <strong className="text-slate-900">{filteredMedicines.length}</strong> of{' '}
                {medicines.length}
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex items-center gap-1 rounded-lg px-2 py-1 font-semibold text-emerald-700 hover:bg-emerald-50"
                >
                  <X className="h-3.5 w-3.5" />
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>

        {/* 2. Skeleton handoff OR Empty State OR Real Results */}
        {skeletonLoading ? (
          <>
            <div className="hidden md:block overflow-hidden rounded-2xl border-[1.5px] border-slate-300/90 bg-white shadow-md shadow-slate-300/60 p-4 space-y-3 no-print">
              {[0, 1, 2, 3, 4].map((row) => (
                <div key={row} className="grid grid-cols-6 gap-4 items-center py-2">
                  <div className="h-4 rounded skeleton-shimmer col-span-2" />
                  <div className="h-4 rounded skeleton-shimmer" />
                  <div className="h-4 rounded skeleton-shimmer" />
                  <div className="h-5 rounded-full skeleton-shimmer" />
                  <div className="h-4 rounded skeleton-shimmer" />
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 gap-3.5 md:hidden no-print">
              {[0, 1, 2].map((card) => (
                <div
                  key={card}
                  className="rounded-2xl border-[1.5px] border-slate-300/90 bg-white p-4 shadow-md shadow-slate-300/60 space-y-3"
                >
                  <div className="flex justify-between gap-3">
                    <div className="h-4 w-40 rounded skeleton-shimmer" />
                    <div className="h-5 w-20 rounded-full skeleton-shimmer" />
                  </div>
                  <div className="h-3.5 w-28 rounded skeleton-shimmer" />
                  <div className="flex justify-between pt-2 border-t border-slate-100">
                    <div className="h-4 w-24 rounded skeleton-shimmer" />
                    <div className="h-4 w-16 rounded skeleton-shimmer" />
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : filteredMedicines.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-400">
              <PackageSearch className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-base font-bold text-slate-900">No medicines found</h3>
            <p className="mt-1 text-sm text-slate-500">
              Try adjusting your search keywords, brand, or stock status filters.
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                Reset Filters
              </button>
            )}
          </div>
        ) : (
          <>
            {/* Desktop Table (always shown when printing) */}
            <div className="hidden md:block print:block overflow-hidden rounded-2xl border-[1.5px] border-slate-300/90 bg-white shadow-md shadow-slate-300/60 animate-handoff">
              <div className="table-scroll overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                  <thead className="bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                    <tr>
                      <th scope="col" className="px-4 py-3.5 whitespace-nowrap">
                        Medicine Name
                      </th>
                      {showHospitalColumns && (
                        <th scope="col" className="px-3 py-3.5 text-teal-800 bg-teal-50/60">
                          Generic / Composition
                        </th>
                      )}
                      <th scope="col" className="px-3 py-3.5 whitespace-nowrap">
                        Potency / Form
                      </th>
                      <th scope="col" className="px-3 py-3.5 whitespace-nowrap">
                        Brand &amp; Manufacturer
                      </th>
                      <th scope="col" className="px-3 py-3.5 whitespace-nowrap">
                        Pack Size
                      </th>
                      <th scope="col" className="px-3 py-3.5 whitespace-nowrap">
                        Stock Status
                      </th>
                      {showHospitalColumns ? (
                        <>
                          <th scope="col" className="px-3 py-3.5 whitespace-nowrap text-right text-teal-800 bg-teal-50/60">
                            PTR
                          </th>
                          <th scope="col" className="px-4 py-3.5 whitespace-nowrap text-right text-teal-800 bg-teal-50/60">
                            PTC
                          </th>
                        </>
                      ) : (
                        <th scope="col" className="px-4 py-3.5 whitespace-nowrap text-right">
                          MRP / PTC
                        </th>
                      )}
                      <th scope="col" className="px-3 py-3.5 whitespace-nowrap text-right no-print">
                        Ask
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {filteredMedicines.map((item) => {
                      const brandStyle =
                        BRAND_PILL_STYLES[item.brand] ||
                        'bg-slate-100 text-slate-800 border-slate-200';
                      const askUrl = buildWhatsAppLink(
                        shop.whatsapp,
                        `Hello ${shop.name}, I would like to check availability of ${item.name} (${item.potencyForm}, ${item.brand} - ${item.packSize}).`
                      );
                      return (
                      <tr
                        key={item.id}
                        className="hover:bg-emerald-50/30 transition-colors"
                      >
                        <td className="px-4 py-3 font-semibold text-slate-900">
                          {item.name}
                        </td>
                        {showHospitalColumns && (
                          <td className="px-3 py-3 text-xs text-slate-600 bg-teal-50/25 max-w-[180px] leading-snug">
                            {item.genericName || '—'}
                          </td>
                        )}
                        <td className="px-3 py-3 whitespace-nowrap">
                          <span className="inline-flex rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700 border border-slate-200/80">
                            {item.potencyForm}
                          </span>
                        </td>
                        <td className="px-3 py-3 max-w-[190px]">
                          <span
                            className={`inline-flex rounded-md border px-2 py-0.5 text-xs font-bold leading-tight ${brandStyle}`}
                          >
                            {item.brand}
                          </span>
                          {item.manufacturer && (
                            <p className="text-[11px] text-slate-500 mt-0.5 leading-tight truncate" title={item.manufacturer}>
                              {item.manufacturer}
                            </p>
                          )}
                        </td>
                        <td className="px-3 py-3 whitespace-nowrap text-slate-600 font-medium">
                          {item.packSize}
                        </td>
                        <td className="px-3 py-3 whitespace-nowrap">
                          <StatusBadge status={item.status} compact={showHospitalColumns} />
                        </td>
                        {showHospitalColumns ? (
                          <>
                            <td className="px-3 py-3 whitespace-nowrap text-right font-semibold text-slate-700 bg-teal-50/25 tabular-nums">
                              {formatCurrency(item.ptr)}
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap text-right font-bold text-slate-900 bg-teal-50/25 tabular-nums">
                              {formatCurrency(item.ptc ?? item.mrp)}
                            </td>
                          </>
                        ) : (
                          <td className="px-4 py-3 whitespace-nowrap text-right font-bold text-slate-900 tabular-nums">
                            {formatCurrency(item.mrp ?? item.ptc)}
                          </td>
                        )}
                        <td className="px-3 py-3 whitespace-nowrap text-right no-print">
                          <a
                            href={askUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={`Ask about ${item.name} on WhatsApp`}
                            className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50/80 px-2.5 py-1 text-xs font-semibold text-emerald-700 hover:bg-emerald-600 hover:text-white transition-colors"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            <span>Ask</span>
                          </a>
                        </td>
                      </tr>
                    );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mobile Card Layout (hidden when printing) */}
            <div className="grid grid-cols-1 gap-3.5 md:hidden no-print animate-handoff">
              {filteredMedicines.map((item) => {
                const brandStyle =
                  BRAND_PILL_STYLES[item.brand] ||
                  'bg-slate-100 text-slate-800 border-slate-200';
                const askUrl = buildWhatsAppLink(
                  shop.whatsapp,
                  `Hello ${shop.name}, I would like to check availability of ${item.name} (${item.potencyForm}, ${item.brand} - ${item.packSize}).`
                );
                return (
                <article
                  key={item.id}
                  className="rounded-2xl border-[1.5px] border-slate-300/90 border-l-4 border-l-emerald-500 bg-white p-4 shadow-md shadow-slate-300/60 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-bold text-slate-900 text-base leading-snug">
                        {item.name}
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-1.5">
                        <span
                          className={`inline-flex rounded-md border px-2 py-0.5 text-[11px] font-bold ${brandStyle}`}
                        >
                          {item.brand}
                        </span>
                        {item.manufacturer && (
                          <span className="text-xs text-slate-500 truncate max-w-[180px]">
                            {item.manufacturer}
                          </span>
                        )}
                      </div>
                    </div>
                    <StatusBadge status={item.status} compact />
                  </div>

                  {showHospitalColumns && (
                    <div className="rounded-lg bg-teal-50/70 border border-teal-100 px-3 py-2 text-xs text-teal-900">
                      <span className="font-semibold">Generic: </span>
                      {item.genericName || '—'}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 font-semibold text-slate-700 border border-slate-200">
                        {item.potencyForm}
                      </span>
                      <span className="text-slate-500 font-medium">{item.packSize}</span>
                    </div>

                    <div className="flex items-center gap-3">
                      {showHospitalColumns ? (
                        <div className="flex items-center gap-2.5 text-xs tabular-nums">
                          <span className="text-slate-600">
                            PTR: <strong className="text-slate-800">{formatCurrency(item.ptr)}</strong>
                          </span>
                          <span className="text-teal-700">
                            PTC:{' '}
                            <strong className="text-slate-900 text-sm">
                              {formatCurrency(item.ptc ?? item.mrp)}
                            </strong>
                          </span>
                        </div>
                      ) : (
                        <div className="text-right tabular-nums">
                          <span className="text-[11px] font-medium text-slate-500 mr-1">
                            MRP
                          </span>
                          <span className="text-base font-extrabold text-slate-900">
                            {formatCurrency(item.mrp ?? item.ptc)}
                          </span>
                        </div>
                      )}

                      <a
                        href={askUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 hover:bg-emerald-600 hover:text-white transition-colors"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>Ask</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
              })}
            </div>
          </>
        )}

        {stockMeta.remarks && (
          <p className="mt-4 text-xs text-slate-600 leading-relaxed">
            <strong>Disclaimer:</strong> {stockMeta.remarks}
          </p>
        )}
      </div>
    </section>
  );
}
