import React, { useState } from 'react';
import {
  FileBadge2,
  ShieldCheck,
  Calendar,
  Building2,
  Eye,
  GraduationCap,
  BadgeCheck,
  Phone,
  Mail,
  BriefcaseMedical,
  AlertCircle,
} from 'lucide-react';
import { Modal } from '../ui/Modal';
import {
  SampleLicencePreview,
  PharmacistPlaceholderAvatar,
} from '../ui/PlaceholderArtwork';
import { buildTelLink, formatDisplayDate } from '../../utils/format';

export function ComplianceSection({ shop, licence, pharmacist }) {
  const [licenceModalOpen, setLicenceModalOpen] = useState(false);

  return (
    <section
      id="compliance"
      className="py-14 sm:py-16 lg:py-20 bg-slate-100 border-y border-slate-200/80 no-print"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mb-10">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-teal-700 border border-teal-200 shadow-sm">
            <ShieldCheck className="h-3.5 w-3.5" />
            Regulatory Transparency
          </div>
          <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Pharmacy Licence &amp; Registered Pharmacist
          </h2>
          <p className="mt-2 text-slate-600 text-sm sm:text-base">
            Official compliance details and supervising pharmacist credentials for{' '}
            <span className="font-semibold text-slate-800">{shop.name}</span>.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Pharmacy Licence Details Card */}
          <div className="lg:col-span-7 flex flex-col rounded-2xl border-[1.5px] border-slate-300/90 bg-white shadow-md shadow-slate-300/60 overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-gradient-to-r from-emerald-50/80 to-white px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
                  <FileBadge2 className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">
                    Pharmacy Licence Details
                  </h3>
                  <p className="text-xs font-medium text-emerald-700">
                    {licence.storeCategory || 'Licensed Homeopathic Pharmacy'}
                  </p>
                </div>
              </div>
              {licence.isSample && (
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-800">
                  <AlertCircle className="h-3.5 w-3.5" />
                  Sample Placeholder
                </span>
              )}
            </div>

            <div className="flex-1 p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Licence Number
                  </p>
                  <p className="mt-1.5 font-mono text-sm sm:text-base font-bold text-slate-900 break-words">
                    {licence.licenceNumber}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Licence Type
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-slate-900 leading-snug">
                    {licence.licenceType}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4">
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <Calendar className="h-3.5 w-3.5 text-emerald-600" />
                    Valid From
                  </p>
                  <p className="mt-1.5 text-sm font-bold text-slate-900">
                    {formatDisplayDate(licence.validFrom)}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4">
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <Calendar className="h-3.5 w-3.5 text-teal-600" />
                    Valid To
                  </p>
                  <p className="mt-1.5 text-sm font-bold text-slate-900">
                    {formatDisplayDate(licence.validTo)}
                  </p>
                </div>

                <div className="sm:col-span-2 rounded-xl border border-slate-200 bg-slate-50/80 p-4">
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <Building2 className="h-3.5 w-3.5 text-emerald-600" />
                    Issuing Authority
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-slate-800 leading-relaxed">
                    {licence.issuingAuthority}
                  </p>
                </div>
              </div>

              {licence.notes && (
                <p className="rounded-lg border border-emerald-100 bg-emerald-50/50 px-3.5 py-2.5 text-xs text-slate-600 leading-relaxed">
                  {licence.notes}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setLicenceModalOpen(true)}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 transition-colors"
                >
                  <Eye className="h-4 w-4" />
                  Preview Licence Document
                </button>
                <span className="text-xs text-slate-500">
                  {licence.documentImage
                    ? 'Uploaded document copy ready to view'
                    : 'Showing sample placeholder document'}
                </span>
              </div>
            </div>
          </div>

          {/* Registered Pharmacist Card */}
          <div className="lg:col-span-5 flex flex-col rounded-2xl border-[1.5px] border-slate-300/90 bg-white shadow-md shadow-slate-300/60 overflow-hidden">
            <div className="relative h-60 sm:h-64 w-full overflow-hidden bg-emerald-700">
              {pharmacist.photo ? (
                <img
                  src={pharmacist.photo}
                  alt={pharmacist.fullName}
                  className="h-full w-full object-cover object-[center_20%]"
                />
              ) : (
                <PharmacistPlaceholderAvatar name={pharmacist.fullName} />
              )}
              {pharmacist.isSample && (
                <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-amber-50/95 px-2.5 py-1 text-[11px] font-semibold text-amber-800 border border-amber-200 shadow-sm">
                  Sample Profile
                </span>
              )}
            </div>

            <div className="flex-1 p-6 space-y-4">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-teal-700">
                  <BadgeCheck className="h-4 w-4" />
                  Registered Pharmacist
                </div>
                <h3 className="mt-1 text-xl font-bold text-slate-900 leading-tight">
                  {pharmacist.fullName}
                </h3>
                <p className="mt-1 flex items-start gap-1.5 text-sm font-medium text-emerald-700">
                  <GraduationCap className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>{pharmacist.qualification}</span>
                </p>
              </div>

              <div className="rounded-xl border border-emerald-100 bg-emerald-50/60 px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-800">
                  Registration Number
                </p>
                <p className="mt-0.5 font-mono text-sm font-bold text-slate-900 break-words">
                  {pharmacist.registrationNumber}
                </p>
              </div>

              {pharmacist.bio && (
                <p className="text-sm text-slate-600 leading-relaxed">{pharmacist.bio}</p>
              )}

              <div className="space-y-2 border-t border-slate-100 pt-4 text-sm">
                {pharmacist.experience && (
                  <div className="flex items-center gap-2.5 text-slate-600">
                    <BriefcaseMedical className="h-4 w-4 text-teal-600 shrink-0" />
                    <span>{pharmacist.experience}</span>
                  </div>
                )}
                {pharmacist.phone && (
                  <a
                    href={buildTelLink(pharmacist.phone)}
                    className="flex items-center gap-2.5 text-slate-700 hover:text-emerald-700 transition-colors"
                  >
                    <Phone className="h-4 w-4 text-emerald-600 shrink-0" />
                    <span className="font-medium">{pharmacist.phone}</span>
                  </a>
                )}
                {pharmacist.email && (
                  <a
                    href={`mailto:${pharmacist.email}`}
                    className="flex items-center gap-2.5 text-slate-700 hover:text-emerald-700 transition-colors min-w-0"
                  >
                    <Mail className="h-4 w-4 text-emerald-600 shrink-0" />
                    <span className="truncate">{pharmacist.email}</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Licence Preview Modal */}
      <Modal
        open={licenceModalOpen}
        onClose={() => setLicenceModalOpen(false)}
        title="Pharmacy Drug Licence Document"
        subtitle={`${shop.name} — ${licence.licenceNumber}`}
        maxWidth="max-w-3xl"
      >
        {licence.documentImage ? (
          <div className="space-y-4">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
              <img
                src={licence.documentImage}
                alt={`Pharmacy Licence for ${shop.name}`}
                className="mx-auto max-h-[65vh] w-auto object-contain"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <span>
                Valid: {formatDisplayDate(licence.validFrom)} to{' '}
                {formatDisplayDate(licence.validTo)}
              </span>
              <span>Issued by: {licence.issuingAuthority}</span>
            </div>
          </div>
        ) : (
          <SampleLicencePreview licence={licence} shop={shop} />
        )}
      </Modal>
    </section>
  );
}
