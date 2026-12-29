import React, { useMemo, useState } from 'react';
import {
  Search,
  Printer,
  Download,
  CalendarClock,
  SlidersHorizontal,
  PackageSearch,
  X,
  Building,
} from 'lucide-react';
import { StatusBadge } from '../ui/StatusBadge';
import { PrintHeader } from './PrintHeader';
import { formatCurrency, formatDisplayDate } from '../../utils/format';
import { exportStockToCsv } from '../../utils/csv';
import { STOCK_STATUSES } from '../../data/defaultData';

export function StockSection({ shop, stockMeta, medicines }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [showHospitalColumns, setShowHospitalColumns] = useState(false);

  const brandOptions = useMemo(() => {
    const unique = Array.from(
      new Set(medicines.map((m) => m.brand).filter(Boolean))
    ).sort((a, b) => a.localeCompare(b));
    return unique;
  }, [medicines]);

  const filteredMedicines = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return medicines.filter((m) => {
      const matchesBrand = selectedBrand === 'All' || m.brand === selectedBrand;
      const matchesStatus = selectedStatus === 'All' || m.status === selectedStatus;
      if (!matchesBrand || !matchesStatus) return false;
      if (!q) return true;
      return [m.name, m.genericName, m.potencyForm, m.brand, m.manufacturer, m.packSize]
        .filter(Boolean)
        .some((field) => field.toLowerCase().includes(q));
    });
  }, [medicines, searchQuery, selectedBrand, selectedStatus]);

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
    searchQuery.trim() !== '' || selectedBrand !== 'All' || selectedStatus !== 'All';

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedBrand('All');
    setSelectedStatus('All');
  };

  const handleExportCsv = () => {
    exportStockToCsv({
      shop,
      stockMeta,
      medicines: filteredMedicines,
      showHospitalColumns,
    });
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section
      id="stock"
      className="py-14 sm:py-16 lg:py-20 bg-[#EDF5F2] border-b border-emerald-200/70"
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
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs sm:text-sm font-semibold text-emerald-700 hover:bg-emerald-50 transition-colors"
                title="Export CSV with Neeraj Homeo Hall header"
              >
                <Download className="h-4 w-4" />
                <span>Export CSV</span>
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
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            {/* Search */}
            <div className="relative md:col-span-6">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search medicine, potency (30C, 200C, 1M, Syrup), brand, or generic name..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white transition-colors"
              />
            </div>

            {/* Brand Filter */}
            <div className="md:col-span-3">
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                aria-label="Filter by brand or manufacturer"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm font-medium text-slate-700 focus:border-emerald-500 focus:bg-white"
              >
                <option value="All">All Brands / Manufacturers</option>
                {brandOptions.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
            </div>

            {/* Status Filter */}
            <div className="md:col-span-3">
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                aria-label="Filter by stock status"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm font-medium text-slate-700 focus:border-emerald-500 focus:bg-white"
              >
                <option value="All">All Stock Statuses</option>
                {STOCK_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Hospital Pharmacy Toggle + Count */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3.5">
            <label className="inline-flex items-center gap-3 cursor-pointer select-none group">
              <button
                type="button"
                role="switch"
                aria-checked={showHospitalColumns}
                onClick={() => setShowHospitalColumns((prev) => !prev)}
                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
                  showHospitalColumns ? 'bg-emerald-600' : 'bg-slate-200 group-hover:bg-slate-300'
                }`}
              >
                <span
                  className={`inline-block h-[18px] w-[18px] transform rounded-full bg-white shadow transition-transform ${
                    showHospitalColumns ? 'translate-x-[22px]' : 'translate-x-1'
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

        {/* Empty State */}
        {filteredMedicines.length === 0 ? (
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
            <div className="hidden md:block print:block overflow-hidden rounded-2xl border-[1.5px] border-slate-300/90 bg-white shadow-md shadow-slate-300/60">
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
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {filteredMedicines.map((item) => (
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
                          <p className="font-semibold text-slate-800 leading-tight">{item.brand}</p>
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
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mobile Card Layout (hidden when printing) */}
            <div className="grid grid-cols-1 gap-3.5 md:hidden no-print">
              {filteredMedicines.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl border-[1.5px] border-slate-300/90 border-l-4 border-l-emerald-500 bg-white p-4 shadow-md shadow-slate-300/60 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-bold text-slate-900 text-base leading-snug">
                        {item.name}
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        <span className="font-semibold text-slate-700">{item.brand}</span>
                        {item.manufacturer ? ` • ${item.manufacturer}` : ''}
                      </p>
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

                    {showHospitalColumns ? (
                      <div className="flex items-center gap-3 text-xs tabular-nums">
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
                        <span className="text-[11px] font-medium text-slate-500 mr-1.5">
                          MRP/PTC
                        </span>
                        <span className="text-base font-extrabold text-slate-900">
                          {formatCurrency(item.mrp ?? item.ptc)}
                        </span>
                      </div>
                    )}
                  </div>
                </article>
              ))}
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
