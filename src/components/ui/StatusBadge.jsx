import React from 'react';
import { CheckCircle2, AlertTriangle, XCircle } from 'lucide-react';

const STATUS_STYLES = {
  'In Stock': {
    className: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    dot: 'bg-emerald-500',
    Icon: CheckCircle2,
  },
  'Low Stock': {
    className: 'bg-amber-50 text-amber-700 border-amber-200',
    dot: 'bg-amber-500',
    Icon: AlertTriangle,
  },
  'Out of Stock': {
    className: 'bg-rose-50 text-rose-700 border-rose-200',
    dot: 'bg-rose-500',
    Icon: XCircle,
  },
};

export function StatusBadge({ status, compact = false }) {
  const config = STATUS_STYLES[status] || STATUS_STYLES['In Stock'];
  const { Icon } = config;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-semibold whitespace-nowrap ${
        compact ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs'
      } ${config.className}`}
    >
      <Icon className={compact ? 'h-3 w-3 shrink-0' : 'h-3.5 w-3.5 shrink-0'} />
      <span>{status}</span>
    </span>
  );
}
