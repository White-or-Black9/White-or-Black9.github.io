import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { siteConfig } from '../site.config.mjs';

export async function GET(context) {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  const thoughts = await getCollection('thoughts', ({ data }) => !data.draft);

  const items = [
    ...posts.map((post) => ({
      title: post.data.title,
      description: post.data.summary,
      pubDate: post.data.date,
      link: `/posts/${post.slug}/`,
      categories: post.data.tags,
    })),
    ...thoughts.map((thought) => ({
      title: thought.data.title,
      description: thought.data.summary,
      pubDate: thought.data.date,
      link: `/thoughts/${thought.slug}/`,
      categories: thought.data.tags,
    })),
  ].sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());

  return rss({
    title: siteConfig.name,
    description: siteConfig.description,
    site: context.site,
    items,
    customData: `<language>zh-CN</language><lastBuildDate>${new Date().toUTCString()}</lastBuildDate>`,
  });
}
