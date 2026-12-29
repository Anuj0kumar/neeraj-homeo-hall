import React, { useEffect, useRef, useState } from 'react';
import { Upload, Trash2, Save, UserCheck } from 'lucide-react';
import { compressImageToDataUrl } from '../../utils/format';
import { PharmacistPlaceholderAvatar } from '../ui/PlaceholderArtwork';

export function PharmacistManagerTab({ pharmacist, onSave, notify }) {
  const [form, setForm] = useState(pharmacist);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    setForm(pharmacist);
  }, [pharmacist]);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const dataUrl = await compressImageToDataUrl(file, 720, 0.8);
      setForm((prev) => ({ ...prev, photo: dataUrl, isSample: false }));
      notify('Pharmacist photo loaded. Click "Save Pharmacist Info" to publish.');
    } catch (err) {
      notify(err.message || 'Could not process image file.', 'error');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = onSave(form);
    if (res?.ok) {
      notify('Pharmacist profile saved successfully.');
    } else {
      notify(res?.error || 'Failed to save pharmacist info.', 'error');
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
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
              <UserCheck className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Registered Pharmacist Info</h2>
              <p className="text-xs text-slate-500">
                Shown prominently alongside pharmacy licence credentials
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
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Full Name *
            </label>
            <input
              type="text"
              required
              value={form.fullName}
              onChange={(e) => handleChange('fullName', e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Qualification *
            </label>
            <input
              type="text"
              required
              value={form.qualification}
              onChange={(e) => handleChange('qualification', e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Registration Number *
            </label>
            <input
              type="text"
              required
              value={form.registrationNumber}
              onChange={(e) => handleChange('registrationNumber', e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-mono text-slate-900 focus:border-emerald-500 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Experience
            </label>
            <input
              type="text"
              value={form.experience || ''}
              onChange={(e) => handleChange('experience', e.target.value)}
              placeholder="e.g., 8+ Years Experience"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Contact Phone
            </label>
            <input
              type="text"
              value={form.phone || ''}
              onChange={(e) => handleChange('phone', e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              value={form.email || ''}
              onChange={(e) => handleChange('email', e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Short Bio
            </label>
            <textarea
              rows={3}
              value={form.bio || ''}
              onChange={(e) => handleChange('bio', e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white"
            />
          </div>
        </div>

        {/* Upload Photo */}
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-slate-800">Pharmacist Photograph</p>
            <p className="text-xs text-slate-500">Portrait photo recommended (JPG, PNG, WebP)</p>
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
              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-white px-3 py-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-50"
            >
              <Upload className="h-3.5 w-3.5" />
              {uploading ? 'Processing...' : form.photo ? 'Replace Photo' : 'Upload Photo'}
            </button>
            {form.photo && (
              <button
                type="button"
                onClick={() => setForm((prev) => ({ ...prev, photo: '' }))}
                className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-white px-2.5 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Remove
              </button>
            )}
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 transition-colors"
          >
            <Save className="h-4 w-4" />
            Save Pharmacist Info
          </button>
        </div>
      </form>

      {/* Live Card Preview */}
      <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-soft">
        <div className="border-b border-slate-100 px-5 py-3 bg-slate-50">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Live Card Preview
          </p>
        </div>
        <div className="h-56 w-full overflow-hidden bg-emerald-700">
          {form.photo ? (
            <img
              src={form.photo}
              alt={form.fullName}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <PharmacistPlaceholderAvatar name={form.fullName} />
          )}
        </div>
        <div className="p-5 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
            Registered Pharmacist
          </p>
          <h3 className="text-lg font-bold text-slate-900">{form.fullName}</h3>
          <p className="text-sm font-medium text-emerald-700">{form.qualification}</p>
          <p className="font-mono text-xs font-bold text-slate-700 pt-1">
            Reg: {form.registrationNumber}
          </p>
          {form.bio && <p className="text-xs text-slate-600 pt-1 leading-relaxed">{form.bio}</p>}
        </div>
      </div>
    </div>
  );
}
