export function formatCurrency(value) {
  const num = Number(value);
  if (!Number.isFinite(num)) return '—';
  return `₹${num.toLocaleString('en-IN', {
    minimumFractionDigits: num % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

export function formatDisplayDate(isoDate) {
  if (!isoDate) return '—';
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function buildTelLink(phone) {
  const cleaned = String(phone || '').replace(/[^\d+]/g, '');
  return cleaned ? `tel:${cleaned}` : '#';
}

export function buildWhatsAppLink(whatsapp, message = '') {
  const digits = String(whatsapp || '').replace(/\D/g, '');
  if (!digits) return '#';
  const query = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${digits}${query}`;
}

export function buildGoogleMapsLink(shopName, address) {
  const query = [shopName, address].filter(Boolean).join(', ');
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function buildGoogleMapsEmbedLink(shopName, address) {
  const query = [shopName, address].filter(Boolean).join(', ');
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
}

/**
 * Compute live Open / Closed status based on standard shop schedule:
 * Mon–Sat: 9:00 AM – 8:30 PM | Sun: 10:00 AM – 2:00 PM
 */
export function getOpenStatus(now = new Date()) {
  const day = now.getDay(); // 0 = Sun, 1..6 = Mon..Sat
  const minutes = now.getHours() * 60 + now.getMinutes();

  if (day === 0) {
    const isOpen = minutes >= 10 * 60 && minutes < 14 * 60;
    return isOpen
      ? { isOpen: true, label: 'Open Now', detail: 'Closes 2:00 PM' }
      : { isOpen: false, label: 'Closed', detail: 'Opens Mon 9:00 AM' };
  }

  const isOpen = minutes >= 9 * 60 && minutes < 20 * 60 + 30;
  if (isOpen) {
    return { isOpen: true, label: 'Open Now', detail: 'Closes 8:30 PM' };
  }
  if (minutes < 9 * 60) {
    return { isOpen: false, label: 'Closed', detail: 'Opens 9:00 AM' };
  }
  return {
    isOpen: false,
    label: 'Closed',
    detail: day === 6 ? 'Opens Sun 10:00 AM' : 'Opens 9:00 AM',
  };
}

/**
 * Compress an uploaded image file to a base64 JPEG/PNG data URL so it fits
 * comfortably in localStorage for the MVP.
 */
export function compressImageToDataUrl(file, maxWidth = 1000, quality = 0.78) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith('image/')) {
      reject(new Error('Please select a valid image file (JPG, PNG, or WebP).'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected file.'));
    reader.onload = (e) => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image content.'));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        resolve(dataUrl);
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}
