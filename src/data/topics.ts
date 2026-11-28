export const TOPIC_IDS = ['ai', 'systems', 'investing', 'math'] as const;

export type TopicId = (typeof TOPIC_IDS)[number];

export interface TopicMeta {
  readonly id: TopicId;
  readonly label: string;
  readonly shortLabel: string;
  readonly blurb: string;
}

export const TOPICS: readonly TopicMeta[] = [
  {
    id: 'ai',
    label: 'AI',
    shortLabel: 'AI',
    blurb:
      'Foundation models, reasoning systems, agent architectures, and the compute supply chain behind them.',
  },
  {
    id: 'systems',
    label: 'Systems & Software Engineering',
    shortLabel: 'Systems',
    blurb:
      'Distributed systems, storage engines, concurrency, and building reliable software from first principles.',
  },
  {
    id: 'investing',
    label: 'Investing',
    shortLabel: 'Investing',
    blurb:
      'Industry value chains, capital allocation, credit contagion, and quantitative mental models.',
  },
  {
    id: 'math',
    label: 'Mathematics',
    shortLabel: 'Math',
    blurb:
      'Competition-style problem solving, proof sketches, and exploratory notes on mathematical conjectures.',
  },
] as const;

export function getTopic(id: TopicId): TopicMeta {
  const found = TOPICS.find((topic) => topic.id === id);
  if (!found) {
    throw new Error(`Unknown topic id: ${String(id)}`);
  }
  return found;
}
