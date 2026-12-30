import React from 'react';
import {
  ShieldCheck,
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  ArrowDown,
  Pill,
  FileCheck2,
  UserCheck,
} from 'lucide-react';
import { buildTelLink, buildWhatsAppLink, buildGoogleMapsLink, getOpenStatus } from '../../utils/format';
import { useMagnetic } from '../../utils/motion';

export function Hero({ shop, stockMeta, medicineCount, inStockCount }) {
  const waMessage = `Hello ${shop.name}, I would like to inquire about homeopathic medicine availability.`;
  const openStatus = getOpenStatus();
  const magCall = useMagnetic();
  const magWa = useMagnetic();
  const magStock = useMagnetic();

  return (
    <section id="home" className="border-b border-slate-100 bg-white no-print">
      {/* Full-Width Homeopathic Medicines Hero Banner */}
      <div className="relative overflow-hidden bg-emerald-950">
        <img
          src="/hero-meds-banner.jpg"
          alt="Homeopathic amber dropper bottles, white sugar globule vials, syrup bottles, and fresh botanical herbs at Neeraj Homeo Hall"
          className="absolute inset-0 h-full w-full object-cover object-center sm:object-[center_65%] lg:object-right-bottom"
        />
        {/* Left-to-right scrim on desktop + even veil on mobile so text is razor-sharp while showcasing medicines clearly */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#072623]/65 sm:bg-transparent sm:bg-gradient-to-r sm:from-[#072623]/95 sm:via-[#0B3B35]/75 sm:to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#072623]/45 to-transparent"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-20">
          <div className="max-w-lg lg:max-w-[580px] space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300/40 bg-white/15 px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-emerald-50 backdrop-blur-sm">
              <ShieldCheck className="h-4 w-4 text-emerald-300 shrink-0" />
              <span>Licensed Homeopathic Pharmacy</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.12] drop-shadow-sm">
                {shop.name}
              </h1>
              <p className="text-base sm:text-lg text-emerald-50/90 max-w-xl leading-relaxed">
                {shop.tagline ||
                  'Trusted retail homeopathic pharmacy supplying sealed dilutions, mother tinctures, syrups, and biochemic remedies from leading manufacturers.'}
              </p>
            </div>

            {/* Quick Action Buttons (Magnetic) */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                {...magCall}
                href={buildTelLink(shop.phone)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-white shadow-md hover:bg-emerald-600 transition-colors"
              >
                <Phone className="h-4 w-4" />
                <span>Call {shop.phone}</span>
              </a>
              <a
                {...magWa}
                href={buildWhatsAppLink(shop.whatsapp, waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/15 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/25 transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-emerald-200" />
                <span>WhatsApp Inquiry</span>
              </a>
              <a
                {...magStock}
                href="#stock"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-emerald-900 shadow-sm hover:bg-emerald-50 transition-colors"
              >
                <span>Check Weekly Stock</span>
                <ArrowDown className="h-4 w-4" />
              </a>
            </div>

            {shop.isContactSample && (
              <p className="text-xs text-emerald-100/80 pt-1">
                Note: Phone and WhatsApp numbers shown are editable placeholders — update them anytime in{' '}
                <span className="font-semibold text-white">Admin Panel → Shop Info</span>.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Store Address, Hours & Pharmacy Snapshot Bar */}
      <div className="relative bg-[#EDF5F2] border-t border-emerald-900/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 sm:py-7">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-stretch">
            {/* Store Address */}
            <a
              href={buildGoogleMapsLink(shop.name, shop.address)}
              target="_blank"
              rel="noopener noreferrer"
              className="lg:col-span-4 group flex items-start gap-3.5 rounded-2xl border-[1.5px] border-slate-300/90 bg-white p-5 shadow-md shadow-slate-300/60 hover:border-emerald-400 hover:shadow-lg transition-all"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <MapPin className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Store Address
                </p>
                <p className="mt-1 text-sm font-medium text-slate-900 leading-snug">
                  {shop.address}
                </p>
              </div>
            </a>

            {/* Opening Hours */}
            <div className="lg:col-span-3 flex items-start gap-3.5 rounded-2xl border-[1.5px] border-slate-300/90 bg-white p-5 shadow-md shadow-slate-300/60">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <Clock className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                    Opening Hours
                  </p>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      openStatus.isOpen
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-slate-100 text-slate-600 border border-slate-200'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        openStatus.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'
                      }`}
                    />
                    {openStatus.label}
                  </span>
                </div>
                <p className="mt-1 text-sm font-medium text-slate-900 leading-snug">
                  {shop.openingHours}
                </p>
              </div>
            </div>

            {/* Pharmacy Snapshot Card */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border-[1.5px] border-emerald-200 bg-white p-5 shadow-md shadow-emerald-900/10 gap-3">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 shrink-0">
                    <Pill className="h-[18px] w-[18px]" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700 leading-tight">
                      Pharmacy Snapshot
                    </p>
                    <p className="text-xs font-bold text-slate-900 leading-tight mt-0.5">
                      {stockMeta.weekLabel}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-xl font-extrabold text-emerald-700 leading-none">
                      {inStockCount}
                    </p>
                    <p className="text-[10px] font-semibold text-slate-500 mt-0.5">In Stock</p>
                  </div>
                  <span className="h-7 w-px bg-slate-200" aria-hidden="true" />
                  <div className="text-right">
                    <p className="text-xl font-extrabold text-slate-800 leading-none">
                      {medicineCount}
                    </p>
                    <p className="text-[10px] font-semibold text-slate-500 mt-0.5">Listed</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-slate-100 pt-2.5 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <FileCheck2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                  Public Drug Licence Display
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <UserCheck className="h-3.5 w-3.5 text-teal-600 shrink-0" />
                  Registered Pharmacist Supervised
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
