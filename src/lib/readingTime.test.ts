import { describe, expect, it } from 'vitest';
import { readingTime } from './readingTime';

describe('readingTime', () => {
  it('returns 1 minute for empty or whitespace input', () => {
    expect(readingTime('')).toBe(1);
    expect(readingTime('   \n\t  ')).toBe(1);
  });

  it('estimates English prose at ~230 words per minute', () => {
    const words460 = Array.from({ length: 460 }, (_, i) => `word${i}`).join(' ');
    expect(readingTime(words460)).toBe(2);

    const words500 = Array.from({ length: 500 }, (_, i) => `word${i}`).join(' ');
    expect(readingTime(words500)).toBe(3);
  });

  it('estimates Chinese prose at ~400 characters per minute', () => {
    const chars800 = '字'.repeat(800);
    expect(readingTime(chars800)).toBe(2);

    const chars850 = '字'.repeat(850);
    expect(readingTime(chars850)).toBe(3);
  });

  it('handles mixed English and Chinese prose', () => {
    const mixed = `${Array.from({ length: 230 }, () => 'system').join(' ')} ${'数'.repeat(400)}`;
    expect(readingTime(mixed)).toBe(2);
  });

  it('strips fenced code blocks before counting prose', () => {
    const codeHeavy = [
      'Short intro sentence.',
      '```go',
      Array.from({ length: 600 }, (_, i) => `func f${i}() {}`).join('\n'),
      '```',
      'Short conclusion.',
    ].join('\n');
    expect(readingTime(codeHeavy)).toBe(1);
  });
});
