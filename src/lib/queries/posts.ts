import { XMLParser } from 'fast-xml-parser';
import { BLOG_URL } from '@/lib/constants';

export interface Post {
  title: string;
  link: string;
  description: string;
  pubDate: string;
}

const parser = new XMLParser({
  parseTagValue: false,
  isArray: (name) => name === 'item',
});

export async function getPosts(): Promise<Post[]> {
  try {
    const response = await fetch(new URL('rss.xml', BLOG_URL), {
      next: { revalidate: 86400, tags: ['posts'] },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) throw new Error(`Blog feed returned ${response.status}`);
    const feed = parser.parse(await response.text());
    return feed.rss.channel.item ?? [];
  } catch (error) {
    // The blog is a separate site: its downtime must not break the home page.
    console.error('Error loading blog posts:', error);
    return [];
  }
}
