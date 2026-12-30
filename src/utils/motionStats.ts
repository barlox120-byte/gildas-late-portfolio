export interface ParsedStat {
  prefix: string;
  target: number;
  suffix: string;
  useFrenchSpaces: boolean;
  isNumeric: boolean;
  raw: string;
}

/**
 * Parses editorial KPI strings like "1 800+", "600K+", "+700", "48", or "Sold out"
 * into animatable numeric parts while preserving exact display formatting.
 */
export function parseStatValue(raw: string): ParsedStat {
  const match = raw.match(/^([^0-9]*)([0-9][0-9\s\u00A0]*)(.*)$/);
  if (!match) {
    return {
      prefix: '',
      target: 0,
      suffix: '',
      useFrenchSpaces: false,
      isNumeric: false,
      raw,
    };
  }

  const [, prefix, numericPart, suffix] = match;
  const cleaned = numericPart.replace(/[\s\u00A0]/g, '');
  const target = Number.parseInt(cleaned, 10);

  if (Number.isNaN(target)) {
    return {
      prefix: '',
      target: 0,
      suffix: '',
      useFrenchSpaces: false,
      isNumeric: false,
      raw,
    };
  }

  return {
    prefix,
    target,
    suffix,
    useFrenchSpaces: /[\s\u00A0]/.test(numericPart.trim()) || target >= 1000,
    isNumeric: true,
    raw,
  };
}

/**
 * Quintic ease-out curve for crisp editorial count-up deceleration.
 */
export function easeOutQuint(t: number): number {
  const clamped = Math.min(Math.max(t, 0), 1);
  return 1 - Math.pow(1 - clamped, 5);
}

/**
 * Formats an animated progress value (0..1) into the exact French KPI string.
 */
export function formatAnimatedStat(parsed: ParsedStat, progress: number): string {
  if (!parsed.isNumeric) return parsed.raw;
  if (progress >= 1) return parsed.raw;
  if (parsed.target === 0) return parsed.raw;

  const eased = easeOutQuint(progress);
  const current = Math.round(parsed.target * eased);
  const formattedNumber = parsed.useFrenchSpaces
    ? current.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
    : current.toString();

  return `${parsed.prefix}${formattedNumber}${parsed.suffix}`;
}
