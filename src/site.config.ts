export interface SiteConfig {
  readonly name: string;
  readonly title: string;
  readonly description: string;
  readonly url: string;
  readonly github: string;
  readonly email: string;
  readonly goatcounterCode: string;
}

export const SITE: SiteConfig = {
  name: 'Enze Long',
  title: 'Enze Long',
  description:
    'Software engineer writing about artificial intelligence, distributed systems, investing, and mathematics.',
  // Keep in sync with astro.config.mjs (`site`) and public/robots.txt when switching domains.
  url: 'https://lavidal.github.io',
  github: 'https://github.com/lavidal',
  email: '',
  // Set your GoatCounter site code (see README.md -> View Counter) to enable view tracking & counts.
  goatcounterCode: 'enze',
};
