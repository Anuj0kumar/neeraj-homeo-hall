import React from 'react';
import { ShieldCheck, FileBadge2, UserRound } from 'lucide-react';
import { formatDisplayDate } from '../../utils/format';

/**
 * Crisp sample licence preview card rendered when the owner hasn't uploaded
 * a real scanned Form 20-C licence image yet.
 */
export function SampleLicencePreview({ licence, shop }) {
  return (
    <div className="relative overflow-hidden rounded-xl border-2 border-dashed border-emerald-200 bg-gradient-to-br from-emerald-50/70 via-white to-teal-50/50 p-6 sm:p-8 text-slate-800">
      {/* Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <span className="-rotate-12 select-none text-5xl sm:text-6xl font-extrabold tracking-widest text-emerald-900/[0.06] uppercase">
          Sample Preview
        </span>
      </div>

      <div className="relative space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-emerald-200/80 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
              <FileBadge2 className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                Sample Document Placeholder
              </p>
              <h4 className="text-lg font-bold text-slate-900">
                {licence.licenceType}
              </h4>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800 border border-amber-200">
            Placeholder — Upload Real Copy in Admin
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div className="rounded-lg bg-white/90 p-3.5 border border-slate-200/80">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Licence Number</p>
            <p className="mt-1 font-mono font-bold text-slate-900">{licence.licenceNumber}</p>
          </div>
          <div className="rounded-lg bg-white/90 p-3.5 border border-slate-200/80">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Validity Period</p>
            <p className="mt-1 font-semibold text-slate-900">
              {formatDisplayDate(licence.validFrom)} – {formatDisplayDate(licence.validTo)}
            </p>
          </div>
          <div className="rounded-lg bg-white/90 p-3.5 border border-slate-200/80 sm:col-span-2">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Licensed Premises</p>
            <p className="mt-1 font-semibold text-slate-900">{shop.name}</p>
            <p className="text-slate-600">{shop.address}</p>
          </div>
          <div className="rounded-lg bg-white/90 p-3.5 border border-slate-200/80 sm:col-span-2">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Issuing Authority</p>
            <p className="mt-1 font-medium text-slate-800">{licence.issuingAuthority}</p>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5 text-emerald-700 font-medium">
            <ShieldCheck className="h-4 w-4" />
            Replace via Admin Panel → Licence Details
          </span>
          <span>JPG / PNG / WebP supported</span>
        </div>
      </div>
    </div>
  );
}

/**
 * Clean avatar placeholder for the Registered Pharmacist card when no photo is uploaded.
 */
export function PharmacistPlaceholderAvatar({ name }) {
  const initials = String(name || 'NH')
    .replace(/\(.*?\)/g, '')
    .replace(/^Dr\.?\s*/i, '')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-emerald-600 via-emerald-700 to-teal-700 text-white">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/15 ring-4 ring-white/25 backdrop-blur-sm">
        {initials ? (
          <span className="text-2xl font-bold tracking-wide">{initials}</span>
        ) : (
          <UserRound className="h-10 w-10 text-white" />
        )}
      </div>
      <span className="mt-3 rounded-full bg-white/15 px-3 py-0.5 text-[11px] font-medium tracking-wide text-emerald-50">
        Sample Photo
      </span>
    </div>
  );
}
