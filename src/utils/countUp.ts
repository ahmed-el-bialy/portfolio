export interface ParsedCountUp {
  prefix: string;
  target: number;
  suffix: string;
  decimals: number;
  useGrouping: boolean;
}

/**
 * Extracts numeric target, prefix, suffix, precision, and grouping from stat display strings
 * such as "43+", "13+", "★ 4.2", "1,250+", or raw numbers like 14 / 0.
 */
export function parseCountUpTarget(raw: string | number): ParsedCountUp | null {
  const safe = typeof raw === 'number' ? String(raw) : String(raw ?? '');
  const match = safe.match(/^([^0-9-]*)(\d[\d,]*(?:\.\d+)?)(.*)$/);
  if (!match) return null;

  const [, prefix, numToken, suffix] = match;
  const useGrouping = numToken.includes(',');
  const cleaned = numToken.replace(/,/g, '');
  const target = Number.parseFloat(cleaned);

  if (!Number.isFinite(target)) return null;

  const dotIdx = cleaned.indexOf('.');
  const decimals = dotIdx >= 0 ? cleaned.length - dotIdx - 1 : 0;

  return {
    prefix,
    target,
    suffix,
    decimals,
    useGrouping,
  };
}

/**
 * Smooth quartic ease-out curve for crisp, weighted numeric roll-up settling.
 */
export function easeOutQuart(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - clamped, 4);
}

/**
 * Formats an interpolated numeric value matching the original target's prefix/suffix/precision.
 */
export function formatCountUpFrame(
  parsed: ParsedCountUp,
  currentNumeric: number,
  finalRaw?: string
): string {
  if (
    finalRaw !== undefined &&
    Math.abs(currentNumeric - parsed.target) < (parsed.decimals > 0 ? 1e-4 : 0.49)
  ) {
    return finalRaw;
  }

  let formattedNum: string;
  if (parsed.decimals > 0) {
    const fixed = currentNumeric.toFixed(parsed.decimals);
    if (parsed.useGrouping) {
      const [intPart, decPart] = fixed.split('.');
      formattedNum = `${Number(intPart).toLocaleString('en-US')}.${decPart}`;
    } else {
      formattedNum = fixed;
    }
  } else {
    const rounded = Math.round(currentNumeric);
    formattedNum = parsed.useGrouping ? rounded.toLocaleString('en-US') : String(rounded);
  }

  return `${parsed.prefix}${formattedNum}${parsed.suffix}`;
}

/**
 * Computes display string between `fromValue` and `parsed.target` at normalized progress [0..1].
 */
export function interpolateCountUp(
  fromValue: number,
  parsed: ParsedCountUp,
  progress: number,
  finalRaw: string
): string {
  if (progress >= 1) return finalRaw;
  const eased = easeOutQuart(progress);
  const current = fromValue + (parsed.target - fromValue) * eased;
  return formatCountUpFrame(parsed, current);
}
