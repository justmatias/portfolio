import Link from 'next/link';
import { ArrowTopRightIcon } from '@radix-ui/react-icons';
import { BLOG_URL } from '@/lib/constants';
import type { Post } from '@/lib/queries/posts';

const dateFormat = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'medium',
  timeZone: 'UTC',
});

export const LatestPosts = ({ posts }: { posts: Post[] }) => {
  return (
    <section className='border-t border-border py-12'>
      <div className='mb-8 flex items-end justify-between gap-4'>
        <div>
          <p className='text-xs font-semibold uppercase tracking-[0.18em] text-primary'>
            Writing
          </p>
          <h2 className='mt-1 font-serif text-3xl font-normal text-foreground'>
            From the Blog
          </h2>
        </div>
        <Link
          href={BLOG_URL}
          target='_blank'
          className='inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline'
        >
          Visit blog
          <ArrowTopRightIcon className='h-4 w-4' />
        </Link>
      </div>
      <ul className='divide-y divide-border'>
        {posts.map(({ title, link, description, pubDate }) => (
          <li
            key={link}
            className='grid gap-1 py-5 first:pt-0 last:pb-0 md:grid-cols-[9rem_1fr] md:gap-6'
          >
            <time
              dateTime={new Date(pubDate).toISOString()}
              className='text-xs font-medium tracking-wide text-muted-foreground md:pt-1.5'
            >
              {dateFormat.format(new Date(pubDate))}
            </time>
            <div>
              <h3 className='font-serif text-xl font-normal text-foreground'>
                <Link
                  href={link}
                  target='_blank'
                  className='transition-colors hover:text-primary'
                >
                  {title}
                </Link>
              </h3>
              <p className='mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground'>
                {description}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};
