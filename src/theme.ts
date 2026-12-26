export const colors = {
  navy: '#0b1d37',
  blue: '#2563eb',
  blueSoft: '#dbeafe',
  page: '#f4f7fb',
  ink: '#0f172a',
  muted: '#64748b',
  card: '#ffffff',
  line: '#e2e8f0',
  danger: '#dc2626',
  ok: '#059669',
  warn: '#d97706',
  glass: '#ffffff',
  bgTop: '#0b1d37',
  bgMid: '#2563eb',
};

export const shadow = {
  shadowColor: '#0b1d37',
  shadowOpacity: 0.08,
  shadowRadius: 16,
  shadowOffset: { width: 0, height: 8 },
  elevation: 4,
};

export const money = (value: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
