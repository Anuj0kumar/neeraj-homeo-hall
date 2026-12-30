import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Upload,
  Download,
  CalendarClock,
  Save,
  Package,
  AlertTriangle,
} from 'lucide-react';
import { Modal } from '../ui/Modal';
import { StatusBadge } from '../ui/StatusBadge';
import { formatCurrency } from '../../utils/format';
import { downloadSampleCsvTemplate, parseMedicinesCsv } from '../../utils/csv';
import { COMMON_BRANDS, POTENCY_FORMS, STOCK_STATUSES } from '../../data/defaultData';
import { useHoldToConfirm } from '../../utils/motion';

function HoldDeleteButton({ itemName, onConfirm }) {
  const hold = useHoldToConfirm(onConfirm, 750);

  return (
    <button
      type="button"
      {...hold.bind}
      title={`Hold to delete ${itemName}`}
      aria-label={`Hold to delete ${itemName}`}
      className="relative overflow-hidden rounded-lg p-1.5 text-slate-500 hover:bg-rose-50 hover:text-rose-600 transition-colors select-none"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 bg-rose-200/90 transition-none"
        style={{ height: `${hold.progress}%` }}
      />
      <Trash2 className="relative h-4 w-4" />
    </button>
  );
}

const EMPTY_MEDICINE = {
  name: '',
  genericName: '',
  potencyForm: '30C',
  brand: 'SBL',
  manufacturer: 'SBL Pvt. Ltd.',
  packSize: '30 ml',
  status: 'In Stock',
  mrp: '',
  ptr: '',
  ptc: '',
};

export function StockManagerTab({
  stockMeta,
  medicines,
  onSaveMeta,
  onAddMedicine,
  onUpdateMedicine,
  onDeleteMedicine,
  onBulkImport,
  notify,
}) {
  const [metaForm, setMetaForm] = useState(stockMeta);
  const [search, setSearch] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [medForm, setMedForm] = useState(EMPTY_MEDICINE);

  // CSV Import state
  const [importOpen, setImportOpen] = useState(false);
  const [importPreview, setImportPreview] = useState(null);
  const [importMode, setImportMode] = useState('replace');
  const [importError, setImportError] = useState('');
  const csvInputRef = useRef(null);

  useEffect(() => {
    setMetaForm(stockMeta);
  }, [stockMeta]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return medicines;
    return medicines.filter((m) =>
      [m.name, m.genericName, m.brand, m.manufacturer, m.potencyForm, m.status]
        .filter(Boolean)
        .some((f) => f.toLowerCase().includes(q))
    );
  }, [medicines, search]);

  const handleMetaSubmit = (e) => {
    e.preventDefault();
    const res = onSaveMeta(metaForm);
    if (res?.ok) {
      notify('Week label and Last Updated date saved.');
    } else {
      notify(res?.error || 'Failed to save stock date.', 'error');
    }
  };

  const openAddModal = () => {
    setEditingItem(null);
    setMedForm(EMPTY_MEDICINE);
    setEditorOpen(true);
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setMedForm({
      name: item.name || '',
      genericName: item.genericName || '',
      potencyForm: item.potencyForm || '30C',
      brand: item.brand || '',
      manufacturer: item.manufacturer || '',
      packSize: item.packSize || '30 ml',
      status: item.status || 'In Stock',
      mrp: item.mrp ?? '',
      ptr: item.ptr ?? '',
      ptc: item.ptc ?? item.mrp ?? '',
    });
    setEditorOpen(true);
  };

  const handleSaveMedicine = (e) => {
    e.preventDefault();
    const mrpNum = Number(medForm.mrp) || 0;
    const ptcNum = medForm.ptc === '' ? mrpNum : Number(medForm.ptc) || mrpNum;
    const ptrNum =
      medForm.ptr === '' ? Number((mrpNum * 0.75).toFixed(2)) : Number(medForm.ptr) || 0;

    const payload = {
      name: medForm.name.trim(),
      genericName: medForm.genericName.trim() || `${medForm.name.trim()} Preparation`,
      potencyForm: medForm.potencyForm.trim(),
      brand: medForm.brand.trim(),
      manufacturer: medForm.manufacturer.trim(),
      packSize: medForm.packSize.trim(),
      status: medForm.status,
      mrp: mrpNum,
      ptr: ptrNum,
      ptc: ptcNum,
    };

    const res = editingItem
      ? onUpdateMedicine(editingItem.id, payload)
      : onAddMedicine(payload);

    if (res?.ok) {
      notify(editingItem ? `Updated "${payload.name}".` : `Added "${payload.name}" to stock.`);
      setEditorOpen(false);
    } else {
      notify(res?.error || 'Could not save medicine.', 'error');
    }
  };

  const handleStatusChange = (item, newStatus) => {
    const res = onUpdateMedicine(item.id, { status: newStatus });
    if (res?.ok) {
      notify(`${item.name} (${item.potencyForm}) marked as ${newStatus}.`);
    }
  };

  const handleDelete = (item) => {
    const res = onDeleteMedicine(item.id);
    if (res?.ok) {
      notify(`Deleted "${item.name}".`);
    }
  };

  const handleCsvFileSelected = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportError('');
    setImportPreview(null);

    const reader = new FileReader();
    reader.onload = (ev) => {
      const parsed = parseMedicinesCsv(String(ev.target?.result || ''));
      if (!parsed.ok) {
        setImportError(parsed.error);
      } else {
        setImportPreview(parsed.items);
        setImportOpen(true);
      }
    };
    reader.onerror = () => {
      setImportError('Could not read the CSV file.');
    };
    reader.readAsText(file);
    if (csvInputRef.current) csvInputRef.current.value = '';
  };

  const handleConfirmImport = () => {
    if (!importPreview || importPreview.length === 0) return;
    const res = onBulkImport(importPreview, importMode);
    if (res?.ok) {
      const today = new Date().toISOString().slice(0, 10);
      onSaveMeta({ ...metaForm, lastUpdated: today });
      notify(`Imported ${res.count} medicines (${importMode === 'replace' ? 'replaced list' : 'appended'}).`);
      setImportOpen(false);
      setImportPreview(null);
    } else {
      notify(res?.error || 'Failed to import CSV.', 'error');
    }
  };

  return (
    <div className="space-y-6">
      {/* Week & Last Updated Card */}
      <form
        onSubmit={handleMetaSubmit}
        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <CalendarClock className="h-[18px] w-[18px]" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Weekly Stock Cycle &amp; Last Updated
              </h2>
              <p className="text-xs text-slate-500">
                Displayed at the top of the public Weekly Stock table, Printout, and CSV export
              </p>
            </div>
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-700 transition-colors"
          >
            <Save className="h-4 w-4" />
            Save Date &amp; Week
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5">
          <div className="md:col-span-4">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
              Week Label
            </label>
            <input
              type="text"
              required
              value={metaForm.weekLabel}
              onChange={(e) => setMetaForm((p) => ({ ...p, weekLabel: e.target.value }))}
              placeholder="e.g., Week 01 • Jan 01 – Jan 07"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white"
            />
          </div>
          <div className="md:col-span-3">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
              Last Updated Date
            </label>
            <input
              type="date"
              required
              value={metaForm.lastUpdated}
              onChange={(e) => setMetaForm((p) => ({ ...p, lastUpdated: e.target.value }))}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white"
            />
          </div>
          <div className="md:col-span-5">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
              Public Note / Disclaimer
            </label>
            <input
              type="text"
              value={metaForm.remarks || ''}
              onChange={(e) => setMetaForm((p) => ({ ...p, remarks: e.target.value }))}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white"
            />
          </div>
        </div>
      </form>

      {/* Toolbar (1. Search expand) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div
          className={`relative flex-1 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            searchFocused ? 'max-w-xl' : 'max-w-md'
          }`}
        >
          <Search
            className={`pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 transition-all duration-200 ${
              searchFocused ? 'text-emerald-600 scale-110' : 'text-slate-400'
            }`}
          />
          <input
            type="search"
            value={search}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search medicines in stock..."
            className={`w-full rounded-xl border bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 shadow-sm transition-all duration-300 ${
              searchFocused
                ? 'border-emerald-500 ring-2 ring-emerald-500/15'
                : 'border-slate-200'
            }`}
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={downloadSampleCsvTemplate}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 shadow-sm"
          >
            <Download className="h-4 w-4 text-slate-500" />
            CSV Template
          </button>

          <input
            ref={csvInputRef}
            type="file"
            accept=".csv,text/csv"
            onChange={handleCsvFileSelected}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => csvInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-teal-200 bg-teal-50 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-teal-800 hover:bg-teal-100 shadow-sm"
          >
            <Upload className="h-4 w-4" />
            Import CSV
          </button>

          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-700 shadow-sm"
          >
            <Plus className="h-4 w-4" />
            Add Medicine
          </button>
        </div>
      </div>

      {importError && (
        <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          <AlertTriangle className="h-[18px] w-[18px] shrink-0 mt-0.5" />
          <span>{importError}</span>
        </div>
      )}

      {/* Medicines Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3 bg-slate-50/80">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600">
            <Package className="h-4 w-4 text-emerald-600" />
            <span>{filtered.length} medicine(s) listed</span>
          </div>
          <span className="text-[11px] text-slate-500">
            Change stock status directly from the dropdown
          </span>
        </div>

        <div className="table-scroll overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-600">
              <tr>
                <th className="px-4 py-3 whitespace-nowrap">Medicine &amp; Generic</th>
                <th className="px-3 py-3 whitespace-nowrap">Potency</th>
                <th className="px-3 py-3 whitespace-nowrap">Brand</th>
                <th className="px-3 py-3 whitespace-nowrap">Pack</th>
                <th className="px-3 py-3 whitespace-nowrap">Quick Status</th>
                <th className="px-3 py-3 whitespace-nowrap text-right">PTR / MRP</th>
                <th className="px-4 py-3 whitespace-nowrap text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-10 text-center text-sm text-slate-500">
                    No medicines match your search. Click <strong>Add Medicine</strong> or{' '}
                    <strong>Import CSV</strong> to add items.
                  </td>
                </tr>
              ) : (
                filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3 max-w-[230px]">
                      <p className="font-semibold text-slate-900 leading-tight">{item.name}</p>
                      <p className="text-[11px] text-slate-500 truncate mt-0.5" title={item.genericName}>
                        {item.genericName || '—'}
                      </p>
                    </td>
                    <td className="px-3 py-3 whitespace-nowrap">
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700 border border-slate-200/70">
                        {item.potencyForm}
                      </span>
                    </td>
                    <td className="px-3 py-3 max-w-[180px]">
                      <p className="font-medium text-slate-800 leading-tight">{item.brand}</p>
                      <p className="text-[11px] text-slate-500 truncate mt-0.5" title={item.manufacturer}>
                        {item.manufacturer}
                      </p>
                    </td>
                    <td className="px-3 py-3 whitespace-nowrap text-slate-600">{item.packSize}</td>
                    <td className="px-3 py-3 whitespace-nowrap">
                      <select
                        aria-label={`Change status for ${item.name}`}
                        value={item.status}
                        onChange={(e) => handleStatusChange(item, e.target.value)}
                        className={`rounded-lg border px-2.5 py-1 text-xs font-semibold focus:border-emerald-500 ${
                          item.status === 'In Stock'
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                            : item.status === 'Low Stock'
                              ? 'border-amber-200 bg-amber-50 text-amber-800'
                              : 'border-rose-200 bg-rose-50 text-rose-800'
                        }`}
                      >
                        {STOCK_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-3 py-3 whitespace-nowrap text-right tabular-nums">
                      <p className="font-bold text-slate-900">{formatCurrency(item.mrp ?? item.ptc)}</p>
                      <p className="text-[11px] text-slate-500">
                        PTR {formatCurrency(item.ptr)}
                      </p>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => openEditModal(item)}
                          title="Edit medicine"
                          className="rounded-lg p-1.5 text-slate-500 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <HoldDeleteButton
                          itemName={item.name}
                          onConfirm={() => handleDelete(item)}
                        />
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Medicine Modal */}
      <Modal
        open={editorOpen}
        onClose={() => setEditorOpen(false)}
        title={editingItem ? 'Edit Medicine' : 'Add New Medicine'}
        subtitle="Changes appear immediately on the public Weekly Stock table."
        maxWidth="max-w-2xl"
      >
        <form onSubmit={handleSaveMedicine} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                Medicine Name *
              </label>
              <input
                type="text"
                required
                value={medForm.name}
                onChange={(e) => setMedForm((p) => ({ ...p, name: e.target.value }))}
                placeholder="e.g., Arnica Montana"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                Generic / Composition Name
              </label>
              <input
                type="text"
                value={medForm.genericName}
                onChange={(e) => setMedForm((p) => ({ ...p, genericName: e.target.value }))}
                placeholder="e.g., Arnica Montana Dilution"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                Potency / Form *
              </label>
              <input
                list="potency-options"
                required
                value={medForm.potencyForm}
                onChange={(e) => setMedForm((p) => ({ ...p, potencyForm: e.target.value }))}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white"
              />
              <datalist id="potency-options">
                {POTENCY_FORMS.map((pf) => (
                  <option key={pf} value={pf} />
                ))}
              </datalist>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                Brand *
              </label>
              <input
                list="brand-options"
                required
                value={medForm.brand}
                onChange={(e) => setMedForm((p) => ({ ...p, brand: e.target.value }))}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white"
              />
              <datalist id="brand-options">
                {COMMON_BRANDS.map((b) => (
                  <option key={b} value={b} />
                ))}
              </datalist>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                Manufacturer
              </label>
              <input
                type="text"
                value={medForm.manufacturer}
                onChange={(e) => setMedForm((p) => ({ ...p, manufacturer: e.target.value }))}
                placeholder="e.g., SBL Pvt. Ltd."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                Pack Size *
              </label>
              <input
                type="text"
                required
                value={medForm.packSize}
                onChange={(e) => setMedForm((p) => ({ ...p, packSize: e.target.value }))}
                placeholder="e.g., 30 ml, 100 ml, 25 gm"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                Stock Status *
              </label>
              <select
                value={medForm.status}
                onChange={(e) => setMedForm((p) => ({ ...p, status: e.target.value }))}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white"
              >
                {STOCK_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                MRP (₹) *
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                required
                value={medForm.mrp}
                onChange={(e) => setMedForm((p) => ({ ...p, mrp: e.target.value }))}
                placeholder="105"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                PTR — Price to Retailer (₹)
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={medForm.ptr}
                onChange={(e) => setMedForm((p) => ({ ...p, ptr: e.target.value }))}
                placeholder="Auto 75% of MRP if blank"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                PTC — Price to Consumer (₹)
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={medForm.ptc}
                onChange={(e) => setMedForm((p) => ({ ...p, ptc: e.target.value }))}
                placeholder="Defaults to MRP if blank"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={() => setEditorOpen(false)}
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-emerald-600 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              {editingItem ? 'Update Medicine' : 'Add to Stock'}
            </button>
          </div>
        </form>
      </Modal>

      {/* CSV Import Preview Modal */}
      <Modal
        open={importOpen}
        onClose={() => setImportOpen(false)}
        title="Confirm CSV Stock Import"
        subtitle={
          importPreview
            ? `Found ${importPreview.length} valid medicine row(s) ready to import.`
            : ''
        }
        maxWidth="max-w-3xl"
      >
        {importPreview && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm">
              <label className="inline-flex items-center gap-2 cursor-pointer font-medium text-slate-800">
                <input
                  type="radio"
                  name="import-mode"
                  checked={importMode === 'replace'}
                  onChange={() => setImportMode('replace')}
                  className="text-emerald-600 focus:ring-emerald-500"
                />
                Replace entire weekly stock list
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer font-medium text-slate-800">
                <input
                  type="radio"
                  name="import-mode"
                  checked={importMode === 'append'}
                  onChange={() => setImportMode('append')}
                  className="text-emerald-600 focus:ring-emerald-500"
                />
                Append to existing list
              </label>
            </div>

            <div className="max-h-64 overflow-y-auto rounded-xl border border-slate-200">
              <table className="min-w-full divide-y divide-slate-200 text-xs text-left">
                <thead className="bg-slate-50 sticky top-0 font-semibold text-slate-600">
                  <tr>
                    <th className="px-3 py-2">Medicine</th>
                    <th className="px-3 py-2">Potency</th>
                    <th className="px-3 py-2">Brand</th>
                    <th className="px-3 py-2">Pack</th>
                    <th className="px-3 py-2">Status</th>
                    <th className="px-3 py-2 text-right">MRP</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {importPreview.slice(0, 25).map((row, i) => (
                    <tr key={`${row.name}-${i}`}>
                      <td className="px-3 py-2 font-semibold text-slate-900">{row.name}</td>
                      <td className="px-3 py-2">{row.potencyForm}</td>
                      <td className="px-3 py-2">{row.brand}</td>
                      <td className="px-3 py-2">{row.packSize}</td>
                      <td className="px-3 py-2">
                        <StatusBadge status={row.status} compact />
                      </td>
                      <td className="px-3 py-2 text-right tabular-nums">
                        {formatCurrency(row.mrp)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {importPreview.length > 25 && (
              <p className="text-xs text-slate-500">
                Showing first 25 of {importPreview.length} rows.
              </p>
            )}

            <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setImportOpen(false)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmImport}
                className="rounded-xl bg-emerald-600 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                Import {importPreview.length} Medicines
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
