import React, { useEffect, useState } from 'react';
import { Phone, MessageCircle, ArrowUp } from 'lucide-react';
import { buildTelLink, buildWhatsAppLink } from '../../utils/format';

/**
 * Sticky mobile bottom action bar (Call + WhatsApp + Back to Top)
 * and subtle desktop Back-to-Top button after scrolling.
 */
export function MobileQuickBar({ shop }) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const waUrl = buildWhatsAppLink(
    shop.whatsapp,
    `Hello ${shop.name}, I would like to inquire about homeopathic medicine availability.`
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Desktop / Tablet floating Back-to-Top button */}
      {showTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
          className="hidden md:inline-flex fixed bottom-6 right-6 z-30 h-11 w-11 items-center justify-center rounded-full border border-emerald-200 bg-white/95 text-emerald-700 shadow-lg shadow-slate-300/60 backdrop-blur-md hover:bg-emerald-600 hover:text-white transition-all no-print animate-handoff"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}

      {/* Mobile sticky thumb-friendly action bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 px-3 py-2 backdrop-blur-md shadow-[0_-4px_20px_-4px_rgba(15,23,42,0.1)] md:hidden no-print">
        <div className="mx-auto flex max-w-md items-center gap-2">
          <a
            href={buildTelLink(shop.phone)}
            className="flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 text-sm font-semibold text-white shadow-sm active:scale-[0.98] transition-transform"
          >
            <Phone className="h-4 w-4 shrink-0" />
            <span>Call Now</span>
          </a>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 text-sm font-semibold text-emerald-800 active:scale-[0.98] transition-transform"
          >
            <MessageCircle className="h-4 w-4 shrink-0 text-emerald-700" />
            <span>WhatsApp</span>
          </a>
          {showTop && (
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 active:scale-95 transition-transform"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </>
  );
}
