import React from 'react';
import { ArrowTopRightIcon } from '@radix-ui/react-icons';
import { LinkPreview } from '@/components/features/shared/link-preview';
import { getResources } from '@/lib/queries/resources';
import { getBloggers } from '@/lib/queries/bloggers';
import { getPeople } from '@/lib/queries/people';

export default async function Page() {
  const [content, bloggers, people] = await Promise.all([
    getResources(),
    getBloggers(),
    getPeople(),
  ]);

  return (
    <div className='py-10 md:py-14'>
      <section className='mb-10 max-w-2xl'>
        <p className='mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary'>
          Reading &amp; Reference
        </p>
        <h2 className='font-serif text-4xl font-normal tracking-tight text-foreground'>
          Recommendations
        </h2>
        <p className='mt-3 text-base leading-relaxed text-muted-foreground'>
          A curated collection of articles, writers, and practitioners that have
          shaped how I think about software and engineering.
        </p>
        <nav
          aria-label='Jump to section'
          className='mt-6 flex flex-wrap gap-2'
        >
          {[
            { href: '#resources', label: `Resources (${content.length})` },
            { href: '#bloggers', label: `Bloggers (${bloggers.length})` },
            { href: '#people', label: `People (${people.length})` },
          ].map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className='rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground'
            >
              {label}
            </a>
          ))}
        </nav>
      </section>

      <section
        id='resources'
        className='scroll-mt-24 border-t border-border py-8'
      >
        <h3 className='mb-5 font-serif text-2xl font-normal text-foreground'>
          Resources
        </h3>
        <ul className='divide-y divide-border'>
          {content.map(({ title, description, url }) => (
            <li key={title} className='group py-4 first:pt-0'>
              <div className='flex items-center gap-1.5'>
                {url ? (
                  <>
                    <LinkPreview
                      url={url}
                      className='font-medium text-foreground underline-offset-4 transition-colors group-hover:text-primary group-hover:underline'
                    >
                      {title}
                    </LinkPreview>
                    <ArrowTopRightIcon className='h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary' />
                  </>
                ) : (
                  <span className='font-medium text-foreground'>{title}</span>
                )}
              </div>
              <p className='mt-1 max-w-3xl text-sm leading-relaxed text-muted-foreground'>
                {description}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section
        id='bloggers'
        className='scroll-mt-24 border-t border-border py-8'
      >
        <h3 className='mb-2 font-serif text-2xl font-normal text-foreground'>
          Bloggers I Read
        </h3>
        <p className='mb-5 max-w-2xl text-sm text-muted-foreground'>
          Writers and engineers whose essays I follow regularly.
        </p>
        <ul className='divide-y divide-border'>
          {bloggers.map(({ authorName, url, description }) => (
            <li key={url} className='group py-4 first:pt-0'>
              <div className='flex items-center gap-1.5'>
                <LinkPreview
                  url={url}
                  className='font-medium text-foreground underline-offset-4 transition-colors group-hover:text-primary group-hover:underline'
                >
                  {authorName}
                </LinkPreview>
                <ArrowTopRightIcon className='h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary' />
              </div>
              <p className='mt-1 max-w-3xl text-sm leading-relaxed text-muted-foreground'>
                {description}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section id='people' className='scroll-mt-24 border-t border-border py-8'>
        <h3 className='mb-2 font-serif text-2xl font-normal text-foreground'>
          People
        </h3>
        <p className='mb-5 max-w-2xl text-sm text-muted-foreground'>
          Practitioners and thinkers worth following.
        </p>
        <ul className='divide-y divide-border'>
          {people.map(({ name, description, url }) => (
            <li key={name} className='group py-4 first:pt-0'>
              <div className='flex items-center gap-1.5'>
                <LinkPreview
                  url={url}
                  className='font-medium text-foreground underline-offset-4 transition-colors group-hover:text-primary group-hover:underline'
                >
                  {name}
                </LinkPreview>
                <ArrowTopRightIcon className='h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary' />
              </div>
              <p className='mt-1 max-w-3xl text-sm leading-relaxed text-muted-foreground'>
                {description}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
