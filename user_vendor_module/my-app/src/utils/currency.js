export const formatINR = (amount) => {
  const number = Number(amount || 0);
  try {
    return number.toLocaleString('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 2, maximumFractionDigits: 2 });
  } catch (_) {
    return `₹${number.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
};

export const parseNumber = (value) => {
  const n = typeof value === 'string' ? value.replace(/[^0-9.\-]/g, '') : value;
  const parsed = parseFloat(n);
  return Number.isFinite(parsed) ? parsed : 0;
};

