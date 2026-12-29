import React from 'react';
import { formatDisplayDate } from '../../utils/format';

/**
 * Header displayed only when printing the Weekly Stock List.
 */
export function PrintHeader({ shop, stockMeta, totalShown }) {
  return (
    <div className="hidden print-only mb-5 border-b-2 border-emerald-700 pb-3 text-slate-900">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-emerald-900">
            {shop.name}
          </h1>
          <p className="text-xs text-slate-700 mt-0.5">{shop.address}</p>
          <p className="text-xs text-slate-600 mt-0.5">
            Phone: {shop.phone} | {shop.openingHours}
          </p>
        </div>
        <div className="text-right text-xs">
          <p className="font-bold text-slate-900 uppercase tracking-wide">
            Weekly Medicine Stock List
          </p>
          <p className="text-slate-700 mt-0.5">{stockMeta.weekLabel}</p>
          <p className="text-slate-600 mt-0.5">
            Last Updated: {formatDisplayDate(stockMeta.lastUpdated)} • {totalShown} items
          </p>
        </div>
      </div>
    </div>
  );
}
