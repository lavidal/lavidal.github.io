import type { TopicId } from '../data/topics';

export interface DatedEntry {
  id: string;
  data: {
    date: Date;
    draft?: boolean;
    topics?: readonly TopicId[];
  };
}

/**
 * Determines whether an entry should be visible in the current build mode.
 */
export function isPublished<T extends DatedEntry>(entry: T, isProd: boolean): boolean {
  if (!isProd) {
    return true;
  }
  return entry.data.draft !== true;
}

/**
 * Returns a new array sorted in descending chronological order (newest first).
 */
export function sortByDateDesc<T extends DatedEntry>(entries: readonly T[]): T[] {
  return [...entries].sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/**
 * Groups entries by UTC year in descending year order, preserving order within each year.
 */
export function groupByYear<T extends DatedEntry>(entries: readonly T[]): [number, T[]][] {
  const map = new Map<number, T[]>();
  for (const entry of sortByDateDesc(entries)) {
    const year = entry.data.date.getUTCFullYear();
    const bucket = map.get(year);
    if (bucket) {
      bucket.push(entry);
    } else {
      map.set(year, [entry]);
    }
  }
  return Array.from(map.entries()).sort((a, b) => b[0] - a[0]);
}

/**
 * Filters entries that belong to the given topic.
 */
export function filterByTopic<T extends DatedEntry>(entries: readonly T[], topic: TopicId): T[] {
  return entries.filter((entry) => entry.data.topics?.includes(topic) ?? false);
}

/**
 * Given a sorted list (newest first) and an entry id, returns `{ prev, next }`
 * where `prev` is the older post and `next` is the newer post.
 */
export function adjacentPosts<T extends DatedEntry>(
  sortedDesc: readonly T[],
  id: string,
): { prev: T | undefined; next: T | undefined } {
  const index = sortedDesc.findIndex((item) => item.id === id);
  if (index === -1) {
    return { prev: undefined, next: undefined };
  }
  return {
    next: index > 0 ? sortedDesc[index - 1] : undefined,
    prev: index < sortedDesc.length - 1 ? sortedDesc[index + 1] : undefined,
  };
}
