import { describe, expect, it } from 'vitest';
import {
  adjacentPosts,
  filterByTopic,
  groupByYear,
  isPublished,
  sortByDateDesc,
  type DatedEntry,
} from './content';

function makeEntry(
  id: string,
  isoDate: string,
  options: { draft?: boolean; topics?: ('ai' | 'systems' | 'investing' | 'math')[] } = {},
): DatedEntry {
  return {
    id,
    data: {
      date: new Date(isoDate),
      draft: options.draft,
      topics: options.topics,
    },
  };
}

describe('isPublished', () => {
  it('hides drafts in production and shows them in development', () => {
    const draft = makeEntry('draft-post', '2026-01-01T00:00:00Z', { draft: true });
    const published = makeEntry('live-post', '2026-01-01T00:00:00Z', { draft: false });
    const defaultDraft = makeEntry('default-post', '2026-01-01T00:00:00Z');

    expect(isPublished(draft, true)).toBe(false);
    expect(isPublished(draft, false)).toBe(true);
    expect(isPublished(published, true)).toBe(true);
    expect(isPublished(defaultDraft, true)).toBe(true);
  });
});

describe('sortByDateDesc & groupByYear', () => {
  it('sorts newest first without mutating the input array', () => {
    const a = makeEntry('a', '2024-05-10T00:00:00Z');
    const b = makeEntry('b', '2026-11-01T00:00:00Z');
    const c = makeEntry('c', '2025-03-15T00:00:00Z');
    const input = [a, b, c];

    const sorted = sortByDateDesc(input);
    expect(sorted.map((x) => x.id)).toEqual(['b', 'c', 'a']);
    expect(input.map((x) => x.id)).toEqual(['a', 'b', 'c']);
  });

  it('groups entries by descending UTC year', () => {
    const entries = [
      makeEntry('old', '2024-01-02T00:00:00Z'),
      makeEntry('new1', '2026-11-20T00:00:00Z'),
      makeEntry('new2', '2026-02-01T00:00:00Z'),
      makeEntry('mid', '2025-07-04T00:00:00Z'),
    ];

    const grouped = groupByYear(entries);
    expect(grouped.map(([year, items]) => [year, items.map((i) => i.id)])).toEqual([
      [2026, ['new1', 'new2']],
      [2025, ['mid']],
      [2024, ['old']],
    ]);
  });
});

describe('filterByTopic', () => {
  it('filters entries matching the given topic', () => {
    const entries = [
      makeEntry('p1', '2026-01-01T00:00:00Z', { topics: ['ai', 'investing'] }),
      makeEntry('p2', '2026-01-02T00:00:00Z', { topics: ['math'] }),
      makeEntry('p3', '2026-01-03T00:00:00Z'),
    ];

    expect(filterByTopic(entries, 'ai').map((e) => e.id)).toEqual(['p1']);
    expect(filterByTopic(entries, 'math').map((e) => e.id)).toEqual(['p2']);
    expect(filterByTopic(entries, 'systems')).toEqual([]);
  });
});

describe('adjacentPosts', () => {
  it('returns correct older (prev) and newer (next) neighbors and handles boundaries', () => {
    const newest = makeEntry('newest', '2026-03-01T00:00:00Z');
    const middle = makeEntry('middle', '2026-02-01T00:00:00Z');
    const oldest = makeEntry('oldest', '2026-01-01T00:00:00Z');
    const list = [newest, middle, oldest];

    expect(adjacentPosts(list, 'newest')).toEqual({ next: undefined, prev: middle });
    expect(adjacentPosts(list, 'middle')).toEqual({ next: newest, prev: oldest });
    expect(adjacentPosts(list, 'oldest')).toEqual({ next: middle, prev: undefined });
    expect(adjacentPosts(list, 'missing')).toEqual({ next: undefined, prev: undefined });
  });
});
