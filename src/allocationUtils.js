export const escapeHTML = (value) => {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
};

export const extractCellValue = (val) => {
  if (val && typeof val === 'object' && !(val instanceof Date) && 'result' in val) {
    return val.result;
  }
  return val;
};

export const parseDaysInStatus = (rawValue) => {
  const val = extractCellValue(rawValue);
  if (val === undefined || val === null) return 0;
  if (typeof val === 'string' && val.trim() === '') return 0;

  const parsed = Number(val);
  if (!Number.isFinite(parsed) || parsed < 0) return 0;
  return Math.floor(parsed);
};

export const compareMatchResults = (a, b) => {
  // 1. Risk level (Acceptable first)
  if (a.riskLevel !== b.riskLevel) {
    return a.riskLevel === 'Acceptable' ? -1 : 1;
  }

  // 2. ABO blood type compatibility
  if (a.aboMatch !== b.aboMatch) {
    return a.aboMatch ? -1 : 1;
  }

  // 3. Patient status (lower number = higher priority)
  if (a.status !== b.status) {
    return a.status - b.status;
  }

  // 4. Accumulated days in current status (higher = higher priority)
  if (a.daysInStatus !== b.daysInStatus) {
    return b.daysInStatus - a.daysInStatus;
  }

  // 5. Initial date added (older dates first — tie-breaker)
  const aTime = a.dateAdded?.getTime?.() || 0;
  const bTime = b.dateAdded?.getTime?.() || 0;
  return aTime - bTime;
};
