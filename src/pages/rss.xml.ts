import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPublishedWriting } from '../lib/collections';
import { SITE } from '../site.config';

export async function GET(context: APIContext) {
  const posts = await getPublishedWriting();
  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site ?? SITE.url,
    xmlns: {
      dc: 'http://purl.org/dc/elements/1.1/',
    },
    customData: '<language>en-US</language>',
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.description,
      link: `/writing/${post.id}/`,
      customData: `<dc:language>${post.data.lang === 'zh' ? 'zh-CN' : 'en-US'}</dc:language>`,
    })),
  });
}
