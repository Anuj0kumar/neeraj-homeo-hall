import React, { useEffect, useRef, useState } from 'react';
import { Upload, Trash2, Save, FileBadge2, CheckCircle2 } from 'lucide-react';
import { compressImageToDataUrl } from '../../utils/format';
import { SampleLicencePreview } from '../ui/PlaceholderArtwork';

export function LicenceManagerTab({ shop, licence, onSave, notify }) {
  const [form, setForm] = useState(licence);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    setForm(licence);
  }, [licence]);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const dataUrl = await compressImageToDataUrl(file, 1100, 0.78);
      setForm((prev) => ({ ...prev, documentImage: dataUrl, isSample: false }));
      notify('Licence image loaded. Click "Save Licence Details" to publish it.');
    } catch (err) {
      notify(err.message || 'Could not process image file.', 'error');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleRemoveImage = () => {
    setForm((prev) => ({ ...prev, documentImage: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = onSave(form);
    if (res?.ok) {
      notify('Licence details saved successfully.');
    } else {
      notify(res?.error || 'Failed to save licence details.', 'error');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 shadow-soft space-y-5"
      >
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <FileBadge2 className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Pharmacy Licence Details</h2>
              <p className="text-xs text-slate-500">
                Displayed publicly in the Compliance &amp; Licence section
              </p>
            </div>
          </div>
          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 cursor-pointer">
            <input
              type="checkbox"
              checked={Boolean(form.isSample)}
              onChange={(e) => handleChange('isSample', e.target.checked)}
              className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
            />
            Mark as Sample
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Licence Number *
            </label>
            <input
              type="text"
              required
              value={form.licenceNumber}
              onChange={(e) => handleChange('licenceNumber', e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-mono text-slate-900 focus:border-emerald-500 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Licence Type *
            </label>
            <input
              type="text"
              required
              value={form.licenceType}
              onChange={(e) => handleChange('licenceType', e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Valid From *
            </label>
            <input
              type="date"
              required
              value={form.validFrom}
              onChange={(e) => handleChange('validFrom', e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Valid To *
            </label>
            <input
              type="date"
              required
              value={form.validTo}
              onChange={(e) => handleChange('validTo', e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Issuing Authority *
            </label>
            <input
              type="text"
              required
              value={form.issuingAuthority}
              onChange={(e) => handleChange('issuingAuthority', e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Public Notes (Optional)
            </label>
            <textarea
              rows={2}
              value={form.notes || ''}
              onChange={(e) => handleChange('notes', e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white"
            />
          </div>
        </div>

        {/* Upload Licence Image */}
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-sm font-semibold text-slate-800">
                Upload Scanned Licence Image
              </p>
              <p className="text-xs text-slate-500">
                Auto-compressed and stored in browser localStorage (JPG, PNG, WebP)
              </p>
            </div>
            <div className="flex items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
              <button
                type="button"
                disabled={uploading}
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-white px-3 py-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-50 transition-colors"
              >
                <Upload className="h-3.5 w-3.5" />
                {uploading ? 'Processing...' : form.documentImage ? 'Replace Image' : 'Upload Image'}
              </button>
              {form.documentImage && (
                <button
                  type="button"
                  onClick={handleRemoveImage}
                  className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-white px-2.5 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Remove
                </button>
              )}
            </div>
          </div>
          {form.documentImage && (
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Custom licence document image ready
            </div>
          )}
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 transition-colors"
          >
            <Save className="h-4 w-4" />
            Save Licence Details
          </button>
        </div>
      </form>

      {/* Live Preview */}
      <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-soft space-y-3">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Document Modal Preview
        </p>
        {form.documentImage ? (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
            <img
              src={form.documentImage}
              alt="Licence Document Preview"
              className="w-full h-auto max-h-[420px] object-contain"
            />
          </div>
        ) : (
          <SampleLicencePreview licence={form} shop={shop} />
        )}
      </div>
    </div>
  );
}
