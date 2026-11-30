const GOATCOUNTER_CODE_RE = /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i;
const SEPARATORS_RE = /[,\s\u00a0]+/g;
const DIGITS_ONLY_RE = /^\d+$/;

export type ViewCountMode = 'views' | 'total';

/**
 * Validates a GoatCounter site subdomain code (letters, digits, internal hyphens).
 */
export function isValidGoatCounterCode(code: string): boolean {
  const trimmed = code.trim();
  if (!trimmed) {
    return false;
  }
  return GOATCOUNTER_CODE_RE.test(trimmed);
}

/**
 * Normalizes a page path for GoatCounter's `/counter/<path>.json` endpoint.
 */
export function normalizeCounterPath(path: string): string {
  const trimmed = path.trim();
  if (trimmed === 'TOTAL') {
    return 'TOTAL';
  }
  const withoutQueryOrHash = trimmed.split(/[?#]/, 1)[0] ?? '';
  const withLeadingSlash = withoutQueryOrHash.startsWith('/')
    ? withoutQueryOrHash
    : `/${withoutQueryOrHash}`;
  if (withLeadingSlash.length > 1 && withLeadingSlash.endsWith('/')) {
    return withLeadingSlash.replace(/\/+$/, '') || '/';
  }
  return withLeadingSlash || '/';
}

/**
 * Builds the GoatCounter public JSON counter URL, or returns `null` if the site code is invalid/unset.
 */
export function buildCounterUrl(siteCode: string, path: string): string | null {
  if (!isValidGoatCounterCode(siteCode)) {
    return null;
  }
  const code = siteCode.trim();
  const normalized = normalizeCounterPath(path);
  return `https://${code}.goatcounter.com/counter/${encodeURIComponent(normalized)}.json`;
}

/**
 * Parses a GoatCounter `count` value (e.g. `"1,234"`, `"1\u00a0234"`, or `42`) into a non-negative integer.
 */
export function parseCountValue(raw: string | number | null | undefined): number | null {
  if (raw === null || raw === undefined) {
    return null;
  }
  if (typeof raw === 'number') {
    if (!Number.isFinite(raw) || !Number.isInteger(raw) || raw < 0) {
      return null;
    }
    return raw;
  }
  const cleaned = raw.trim().replace(SEPARATORS_RE, '');
  if (!DIGITS_ONLY_RE.test(cleaned)) {
    return null;
  }
  const parsed = Number.parseInt(cleaned, 10);
  if (!Number.isSafeInteger(parsed) || parsed < 0) {
    return null;
  }
  return parsed;
}

/**
 * Formats a GoatCounter count into a human-readable label (`42 views`, `1,234 total views`).
 */
export function formatViewCount(
  raw: string | number | null | undefined,
  mode: ViewCountMode = 'views',
): string | null {
  const count = parseCountValue(raw);
  if (count === null) {
    return null;
  }
  const formatted = new Intl.NumberFormat('en-US').format(count);
  if (mode === 'total') {
    return `${formatted} ${count === 1 ? 'total view' : 'total views'}`;
  }
  return `${formatted} ${count === 1 ? 'view' : 'views'}`;
}
