export interface SiteConfig {
  readonly name: string;
  readonly title: string;
  readonly description: string;
  readonly url: string;
  readonly github: string;
  readonly email: string;
}

export const SITE: SiteConfig = {
  name: 'Ezra Long',
  title: 'Ezra Long',
  description:
    'Ezra Long writes about artificial intelligence, distributed systems, investing, and mathematics.',
  // Keep in sync with astro.config.mjs (`site`) and public/robots.txt when switching domains.
  url: 'https://lavidal.github.io',
  github: 'https://github.com/lavidal',
  email: '',
};
