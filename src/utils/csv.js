/**
 * CSV Export & Import utilities for Neeraj Homeo Hall Weekly Stock.
 */

function escapeCsvCell(value) {
  const str = String(value ?? '');
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function exportStockToCsv({ shop, stockMeta, medicines, showHospitalColumns }) {
  const headerLines = [
    [shop.name],
    [`Address: ${shop.address}`],
    [`Weekly Stock Report | ${stockMeta.weekLabel} | Last Updated: ${stockMeta.lastUpdated}`],
    [],
  ];

  const columns = showHospitalColumns
    ? [
        'Medicine Name',
        'Generic / Composition Name',
        'Potency / Form',
        'Brand',
        'Manufacturer',
        'Pack Size',
        'Stock Status',
        'PTR (INR)',
        'PTC (INR)',
        'MRP (INR)',
      ]
    : [
        'Medicine Name',
        'Potency / Form',
        'Brand',
        'Manufacturer',
        'Pack Size',
        'Stock Status',
        'MRP / PTC (INR)',
      ];

  const rows = medicines.map((m) =>
    showHospitalColumns
      ? [
          m.name,
          m.genericName || '',
          m.potencyForm,
          m.brand,
          m.manufacturer || '',
          m.packSize,
          m.status,
          m.ptr ?? '',
          m.ptc ?? m.mrp ?? '',
          m.mrp ?? '',
        ]
      : [
          m.name,
          m.potencyForm,
          m.brand,
          m.manufacturer || '',
          m.packSize,
          m.status,
          m.mrp ?? m.ptc ?? '',
        ]
  );

  const csvContent = [...headerLines, columns, ...rows]
    .map((row) => row.map(escapeCsvCell).join(','))
    .join('\r\n');

  // Prepend UTF-8 BOM so Excel opens ₹ / punctuation cleanly
  const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const safeDate = (stockMeta.lastUpdated || 'weekly').replace(/[^0-9-]/g, '');
  link.href = url;
  link.download = `neeraj-homeo-hall-stock-${safeDate}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function downloadSampleCsvTemplate() {
  const columns = [
    'Medicine Name',
    'Generic Name',
    'Potency Form',
    'Brand',
    'Manufacturer',
    'Pack Size',
    'Status',
    'MRP',
    'PTR',
    'PTC',
  ];
  const sampleRows = [
    [
      'Arnica Montana',
      'Arnica Montana Dilution',
      '200C',
      'SBL',
      'SBL Pvt. Ltd.',
      '30 ml',
      'In Stock',
      '105',
      '78.75',
      '105',
    ],
    [
      'Berberis Vulgaris',
      'Berberis Vulgaris Mother Tincture',
      'Mother Tincture',
      'Schwabe',
      'Dr. Willmar Schwabe India Pvt. Ltd.',
      '30 ml',
      'Low Stock',
      '120',
      '91.20',
      '120',
    ],
    [
      'Bryonia Alba',
      'Bryonia Alba Dilution',
      '30C',
      'Dr. Reckeweg',
      'Dr. Reckeweg & Co. GmbH',
      '11 ml',
      'Out of Stock',
      '155',
      '119.35',
      '155',
    ],
  ];

  const content = [columns, ...sampleRows]
    .map((row) => row.map(escapeCsvCell).join(','))
    .join('\r\n');

  const blob = new Blob(['\uFEFF' + content], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'neeraj-homeo-hall-import-template.csv';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * RFC-4180-compatible single-line CSV splitter.
 */
function splitCsvLine(line) {
  const cells = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"' && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        current += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      cells.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  cells.push(current.trim());
  return cells;
}

function normalizeStatus(raw) {
  const val = String(raw || '').toLowerCase();
  if (val.includes('out')) return 'Out of Stock';
  if (val.includes('low')) return 'Low Stock';
  return 'In Stock';
}

function findColumnIndex(headers, candidates) {
  const normalized = headers.map((h) => h.toLowerCase().replace(/[^a-z0-9]/g, ''));
  for (const candidate of candidates) {
    const target = candidate.toLowerCase().replace(/[^a-z0-9]/g, '');
    const idx = normalized.findIndex((h) => h === target || h.includes(target));
    if (idx !== -1) return idx;
  }
  return -1;
}

/**
 * Parse an uploaded CSV string into normalized medicine records.
 */
export function parseMedicinesCsv(text) {
  const cleaned = text.replace(/^\uFEFF/, '');
  const lines = cleaned
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  if (lines.length < 2) {
    return {
      ok: false,
      error: 'CSV file must contain a header row and at least one medicine row.',
      items: [],
    };
  }

  // Locate header row (supports CSVs exported by this app which include 3 metadata lines)
  let headerRowIdx = lines.findIndex((l) => {
    const low = l.toLowerCase();
    return low.includes('medicine') && (low.includes('brand') || low.includes('potency'));
  });
  if (headerRowIdx === -1) headerRowIdx = 0;

  const headers = splitCsvLine(lines[headerRowIdx]);
  const nameIdx = findColumnIndex(headers, ['medicinename', 'medicine', 'name']);
  const genericIdx = findColumnIndex(headers, ['genericname', 'generic', 'composition']);
  const potencyIdx = findColumnIndex(headers, ['potencyform', 'potency', 'form']);
  const brandIdx = findColumnIndex(headers, ['brand']);
  const manufacturerIdx = findColumnIndex(headers, ['manufacturer', 'company']);
  const packIdx = findColumnIndex(headers, ['packsize', 'pack', 'size']);
  const statusIdx = findColumnIndex(headers, ['stockstatus', 'status', 'availability']);
  const mrpIdx = findColumnIndex(headers, ['mrp', 'mrpptc']);
  const ptrIdx = findColumnIndex(headers, ['ptr']);
  const ptcIdx = findColumnIndex(headers, ['ptc']);

  if (nameIdx === -1) {
    return {
      ok: false,
      error: 'Could not find a "Medicine Name" column in the CSV header.',
      items: [],
    };
  }

  const items = [];
  for (let i = headerRowIdx + 1; i < lines.length; i += 1) {
    const cells = splitCsvLine(lines[i]);
    const name = cells[nameIdx];
    if (!name) continue;

    const mrpVal = mrpIdx !== -1 ? parseFloat(String(cells[mrpIdx] || '').replace(/[^\d.]/g, '')) : NaN;
    const ptcVal = ptcIdx !== -1 ? parseFloat(String(cells[ptcIdx] || '').replace(/[^\d.]/g, '')) : NaN;
    const ptrVal = ptrIdx !== -1 ? parseFloat(String(cells[ptrIdx] || '').replace(/[^\d.]/g, '')) : NaN;

    const finalMrp = Number.isFinite(mrpVal) ? mrpVal : Number.isFinite(ptcVal) ? ptcVal : 0;
    const finalPtc = Number.isFinite(ptcVal) ? ptcVal : finalMrp;
    const finalPtr = Number.isFinite(ptrVal) ? ptrVal : Number((finalMrp * 0.75).toFixed(2));

    items.push({
      name,
      genericName: genericIdx !== -1 ? cells[genericIdx] || `${name} Preparation` : `${name} Preparation`,
      potencyForm: potencyIdx !== -1 ? cells[potencyIdx] || '30C' : '30C',
      brand: brandIdx !== -1 ? cells[brandIdx] || 'Other' : 'Other',
      manufacturer: manufacturerIdx !== -1 ? cells[manufacturerIdx] || cells[brandIdx] || '' : '',
      packSize: packIdx !== -1 ? cells[packIdx] || '30 ml' : '30 ml',
      status: statusIdx !== -1 ? normalizeStatus(cells[statusIdx]) : 'In Stock',
      mrp: finalMrp,
      ptc: finalPtc,
      ptr: finalPtr,
    });
  }

  if (items.length === 0) {
    return {
      ok: false,
      error: 'No valid medicine rows were found after the header row.',
      items: [],
    };
  }

  return { ok: true, items };
}
