import { getCollection, type CollectionEntry } from 'astro:content';
import { filterByTopic, isPublished, sortByDateDesc } from './content';
import type { TopicId } from '../data/topics';

export type WritingEntry = CollectionEntry<'writing'>;
export type ProjectEntry = CollectionEntry<'projects'>;

const isProd = import.meta.env.PROD;

/**
 * Returns published writing entries sorted newest first.
 */
export async function getPublishedWriting(): Promise<WritingEntry[]> {
  const entries = await getCollection('writing');
  return sortByDateDesc(entries.filter((entry) => isPublished(entry, isProd)));
}

/**
 * Returns published writing entries filtered by topic, sorted newest first.
 */
export async function getPublishedWritingByTopic(topic: TopicId): Promise<WritingEntry[]> {
  const posts = await getPublishedWriting();
  return filterByTopic(posts, topic);
}

/**
 * Returns published project entries sorted featured-first, then newest first.
 */
export async function getPublishedProjects(): Promise<ProjectEntry[]> {
  const entries = await getCollection('projects');
  const visible = entries.filter((entry) => isPublished(entry, isProd));
  return sortByDateDesc(visible).sort((a, b) => Number(b.data.featured) - Number(a.data.featured));
}

/**
 * Returns published project entries filtered by topic, sorted featured-first then newest first.
 */
export async function getPublishedProjectsByTopic(topic: TopicId): Promise<ProjectEntry[]> {
  const projects = await getPublishedProjects();
  return filterByTopic(projects, topic);
}
