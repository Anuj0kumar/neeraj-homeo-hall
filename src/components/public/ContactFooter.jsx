import React from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  MessageCircle,
  Clock,
  Navigation,
  Leaf,
  LockKeyhole,
  Mail,
  ExternalLink,
} from 'lucide-react';
import {
  buildGoogleMapsLink,
  buildGoogleMapsEmbedLink,
  buildTelLink,
  buildWhatsAppLink,
  getOpenStatus,
} from '../../utils/format';
import { useMagnetic } from '../../utils/motion';

export function ContactFooter({ shop, licence }) {
  const mapsUrl = buildGoogleMapsLink(shop.name, shop.address);
  const mapsEmbedUrl = buildGoogleMapsEmbedLink(shop.name, shop.address);
  const openStatus = getOpenStatus();
  const waUrl = buildWhatsAppLink(
    shop.whatsapp,
    `Hello ${shop.name}, I need directions or medicine availability details.`
  );
  const magWa = useMagnetic();

  return (
    <>
      {/* Contact Section */}
      <section id="contact" className="py-14 sm:py-16 lg:py-20 bg-slate-100 no-print">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10 items-stretch">
            {/* Left Info */}
            <div className="md:col-span-6 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                  Visit or Reach Us
                </p>
                <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                  Contact {shop.name}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-slate-600">
                  Drop by our counter near Janta Inter College in Bankata, Deoria, or reach out for
                  medicine availability and fresh weekly stock updates.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5 rounded-xl border-[1.5px] border-slate-300/90 bg-white p-4 shadow-md shadow-slate-300/50">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-white">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                      Shop Address
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-900 leading-relaxed">
                      {shop.name}
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed">{shop.address}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-3.5">
                  <div className="flex items-start gap-3 rounded-xl border-[1.5px] border-slate-300/90 bg-white p-4 shadow-md shadow-slate-300/50">
                    <Phone className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Phone
                      </p>
                      <a
                        href={buildTelLink(shop.phone)}
                        className="mt-1 block text-sm font-bold text-slate-900 hover:text-emerald-700"
                      >
                        {shop.phone}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-xl border-[1.5px] border-slate-300/90 bg-white p-4 shadow-md shadow-slate-300/50">
                    <Clock className="h-5 w-5 text-teal-600 shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                          Opening Hours
                        </p>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            openStatus.isOpen
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-slate-100 text-slate-600 border border-slate-200'
                          }`}
                        >
                          {openStatus.label}
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-medium text-slate-800 leading-snug">
                        {shop.openingHours}
                      </p>
                    </div>
                  </div>
                </div>

                {shop.email && (
                  <div className="flex items-center gap-3 rounded-xl border-[1.5px] border-slate-300/90 bg-white px-4 py-3 shadow-md shadow-slate-300/50">
                    <Mail className="h-[18px] w-[18px] text-emerald-600 shrink-0" />
                    <a
                      href={`mailto:${shop.email}`}
                      className="text-sm font-medium text-slate-700 hover:text-emerald-700 truncate"
                    >
                      {shop.email}
                    </a>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  {...magWa}
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-3 text-sm font-semibold text-emerald-800 hover:bg-emerald-100 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  Message on WhatsApp
                </a>
              </div>
            </div>

            {/* Right Location Card with Embedded Map */}
            <div className="md:col-span-6">
              <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-emerald-200/80 bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-800 p-6 sm:p-7 text-white shadow-lg shadow-emerald-950/20 relative gap-5">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-teal-400/15 blur-2xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-10 -bottom-10 h-48 w-48 rounded-full bg-emerald-400/15 blur-2xl"
                />

                <div className="relative space-y-2.5">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold tracking-wide text-emerald-50 backdrop-blur-sm">
                    <MapPin className="h-3.5 w-3.5" />
                    Bankata, Deoria • Uttar Pradesh 274704
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                    Easy to Find Near Janta Inter College
                  </h3>
                </div>

                {/* Integrated Google Map */}
                <div className="relative overflow-hidden rounded-xl border border-white/20 bg-emerald-950/40 shadow-inner h-56 sm:h-64 w-full">
                  <iframe
                    title={`Map location of ${shop.name}`}
                    src={mapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                    allowFullScreen
                  />
                </div>

                <div className="relative space-y-3">
                  <div className="rounded-xl bg-white/10 border border-white/15 px-4 py-3 backdrop-blur-sm text-sm">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-200">
                      Pharmacy Licence Ref.
                    </p>
                    <p className="mt-0.5 font-mono text-xs sm:text-sm font-bold text-white break-words">
                      {licence.licenceNumber}
                    </p>
                  </div>

                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-emerald-900 shadow hover:bg-emerald-50 transition-colors"
                  >
                    <Navigation className="h-4 w-4 text-emerald-700" />
                    Open Location in Google Maps
                    <ExternalLink className="h-3.5 w-3.5 text-emerald-700" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer (extra bottom padding on mobile for sticky action bar) */}
      <footer className="border-t border-slate-200 bg-slate-900 text-slate-300 pb-20 md:pb-0 no-print">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
            <div className="max-w-md space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white">
                  <Leaf className="h-5 w-5" />
                </div>
                <span className="text-lg font-extrabold text-white tracking-tight">
                  {shop.name}
                </span>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">{shop.address}</p>
              <p className="text-xs text-slate-400">{shop.openingHours}</p>
            </div>

            <div className="flex flex-wrap gap-10 text-sm">
              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-white">
                  Quick Links
                </p>
                <ul className="space-y-1.5">
                  <li>
                    <a href="#home" className="hover:text-emerald-400 transition-colors">
                      Home
                    </a>
                  </li>
                  <li>
                    <a href="#stock" className="hover:text-emerald-400 transition-colors">
                      Weekly Stock
                    </a>
                  </li>
                  <li>
                    <a href="#compliance" className="hover:text-emerald-400 transition-colors">
                      Licence &amp; Pharmacist
                    </a>
                  </li>
                  <li>
                    <a href="#contact" className="hover:text-emerald-400 transition-colors">
                      Contact &amp; Directions
                    </a>
                  </li>
                </ul>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-white">
                  Store Management
                </p>
                <ul className="space-y-1.5">
                  <li>
                    <Link
                      to="/admin"
                      className="inline-flex items-center gap-1.5 hover:text-emerald-400 transition-colors"
                    >
                      <LockKeyhole className="h-3.5 w-3.5" />
                      Admin Panel
                    </Link>
                  </li>
                  <li>
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-emerald-400 transition-colors"
                    >
                      Google Maps Directions
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
            <p>
              © {new Date().getFullYear()} {shop.name}. All rights reserved.
            </p>
            <p>
              Medicines should be taken as advised by a qualified registered homeopathic physician.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
