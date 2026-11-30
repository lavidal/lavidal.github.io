import { describe, expect, it } from 'vitest';
import {
  buildCounterUrl,
  formatViewCount,
  isValidGoatCounterCode,
  normalizeCounterPath,
  parseCountValue,
} from './viewCounter';

describe('isValidGoatCounterCode', () => {
  it('accepts valid GoatCounter codes', () => {
    expect(isValidGoatCounterCode('enzelong')).toBe(true);
    expect(isValidGoatCounterCode('enze-long-1')).toBe(true);
    expect(isValidGoatCounterCode('  a1  ')).toBe(true);
  });

  it('rejects empty strings, leading/trailing hyphens, spaces, and URLs', () => {
    expect(isValidGoatCounterCode('')).toBe(false);
    expect(isValidGoatCounterCode('   ')).toBe(false);
    expect(isValidGoatCounterCode('-enzelong')).toBe(false);
    expect(isValidGoatCounterCode('enzelong-')).toBe(false);
    expect(isValidGoatCounterCode('enze long')).toBe(false);
    expect(isValidGoatCounterCode('https://enzelong.goatcounter.com')).toBe(false);
    expect(isValidGoatCounterCode('enze/long')).toBe(false);
  });
});

describe('normalizeCounterPath', () => {
  it('preserves TOTAL and root path', () => {
    expect(normalizeCounterPath('TOTAL')).toBe('TOTAL');
    expect(normalizeCounterPath('  TOTAL  ')).toBe('TOTAL');
    expect(normalizeCounterPath('/')).toBe('/');
    expect(normalizeCounterPath('')).toBe('/');
  });

  it('normalizes leading/repeated slashes, preserves trailing slashes, and strips query/hash', () => {
    expect(normalizeCounterPath('writing/hello-world')).toBe('/writing/hello-world');
    expect(normalizeCounterPath('/writing/hello-world/')).toBe('/writing/hello-world/');
    expect(normalizeCounterPath('/writing//hello-world///')).toBe('/writing/hello-world/');
    expect(normalizeCounterPath('/writing/hello-world/?ref=rss#top')).toBe('/writing/hello-world/');
  });
});

describe('buildCounterUrl', () => {
  it('returns null when siteCode is empty or invalid', () => {
    expect(buildCounterUrl('', 'TOTAL')).toBeNull();
    expect(buildCounterUrl('   ', '/writing/hello-world/')).toBeNull();
    expect(buildCounterUrl('bad/code', 'TOTAL')).toBeNull();
  });

  it('builds encoded GoatCounter JSON endpoint URLs', () => {
    expect(buildCounterUrl('enzelong', 'TOTAL')).toBe(
      'https://enzelong.goatcounter.com/counter/TOTAL.json',
    );
    expect(buildCounterUrl('enzelong', '/writing/hello-world/')).toBe(
      'https://enzelong.goatcounter.com/counter/%2Fwriting%2Fhello-world%2F.json',
    );
  });
});

describe('parseCountValue', () => {
  it('parses integers and formatted strings', () => {
    expect(parseCountValue(0)).toBe(0);
    expect(parseCountValue(42)).toBe(42);
    expect(parseCountValue('0')).toBe(0);
    expect(parseCountValue('1,234')).toBe(1234);
    expect(parseCountValue('1\u00a0234')).toBe(1234);
    expect(parseCountValue(' 98 765 ')).toBe(98765);
  });

  it('returns null for negative, fractional, non-numeric, or nullish inputs', () => {
    expect(parseCountValue(null)).toBeNull();
    expect(parseCountValue(undefined)).toBeNull();
    expect(parseCountValue('')).toBeNull();
    expect(parseCountValue('-5')).toBeNull();
    expect(parseCountValue(-1)).toBeNull();
    expect(parseCountValue(1.5)).toBeNull();
    expect(parseCountValue(Number.NaN)).toBeNull();
    expect(parseCountValue('abc')).toBeNull();
  });
});

describe('formatViewCount', () => {
  it('formats singular and plural counts for both modes', () => {
    expect(formatViewCount(0, 'views')).toBe('0 views');
    expect(formatViewCount(1, 'views')).toBe('1 view');
    expect(formatViewCount('1,234', 'views')).toBe('1,234 views');

    expect(formatViewCount(1, 'total')).toBe('1 total view');
    expect(formatViewCount('2,500', 'total')).toBe('2,500 total views');
    expect(formatViewCount('bad', 'total')).toBeNull();
  });
});
