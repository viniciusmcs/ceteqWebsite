const DANGEROUS_PATTERNS = [
  /<script/gi,
  /<\/script/gi,
  /javascript:/gi,
  /onerror\s*=/gi,
  /onclick\s*=/gi,
  /onload\s*=/gi,
  /<iframe/gi,
  /<object/gi,
  /<embed/gi,
  /eval\s*\(/gi,
  /document\.cookie/gi,
  /localStorage\./gi,
];

function removeControlChars(value: string): string {
  return value
    .split('')
    .filter((char) => {
      const code = char.charCodeAt(0);
      return !(code <= 31 || code === 127);
    })
    .join('');
}

export function sanitizeInput(value: string, maxLength = 500): string {
  if (!value) {
    return '';
  }

  let sanitized = value.replace(/<[^>]*>/g, ' ');

  DANGEROUS_PATTERNS.forEach((pattern) => {
    sanitized = sanitized.replace(pattern, ' ');
  });

  sanitized = removeControlChars(sanitized).replace(/\s+/g, ' ').trim();

  return sanitized.slice(0, maxLength);
}

export function sanitizeObject<T extends object>(obj: T): T {
  const source = obj as Record<string, unknown>;
  const sanitizedEntries = Object.entries(source).map(([key, value]) => {
    if (typeof value === 'string') {
      return [key, sanitizeInput(value)];
    }
    return [key, value];
  });

  return Object.fromEntries(sanitizedEntries) as T;
}
