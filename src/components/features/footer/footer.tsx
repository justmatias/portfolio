import React from 'react';
import { GitHubLogoIcon, LinkedInLogoIcon } from '@radix-ui/react-icons';
import Link from 'next/link';
import {
  Carousel,
  CarouselItem,
  CarouselContent,
  CarouselPrevious,
  CarouselNext,
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';

const quotes = [
  {
    quote: 'In the face of ambiguity, refuse the temptation to guess.',
    author: 'Tim Peters',
  },
  {
    quote: "If the implementation is hard to explain, it's a bad idea.",
    author: 'Tim Peters',
  },
  {
    quote: 'Clean code always looks like it was written by someone who cares.',
    author: 'Robert C. Martin',
  },
  {
    quote:
      'Static typing is to reliable programming what a spelling checker is to a good writer.',
    author: 'Peter Van Roy',
  },
];

export const Footer = () => {
  return (
    <footer className='mt-auto border-t border-border pt-10'>
      <section className='grid grid-cols-1 gap-8 md:grid-cols-[1.3fr_1fr] md:items-center'>
        <div className='space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base'>
          <p>
            I&apos;m currently pursuing a{' '}
            <span className='font-medium text-foreground'>
              Bachelor&apos;s degree in Information Systems
            </span>{' '}
            in Argentina, after graduating as a Programmer Analyst.
          </p>
          <p>
            My work focuses on{' '}
            <span className='font-medium text-foreground'>
              Python backend engineering, AI services, and developer tooling
            </span>{' '}
            - building maintainable systems and collaborating across teams to
            ship real-world software.
          </p>
        </div>

        <Carousel className='mx-auto w-10/12 max-w-md'>
          <CarouselContent>
            {quotes.map(({ quote, author }) => (
              <CarouselItem key={quote}>
                <Card className='border-border bg-card/60'>
                  <CardContent className='flex min-h-28 flex-col justify-center p-5'>
                    <blockquote className='border-l-2 border-primary pl-3.5 font-serif text-sm italic text-foreground'>
                      <p>&ldquo;{quote}&rdquo;</p>
                      <footer className='mt-2 font-sans text-xs not-italic text-muted-foreground'>
                        - {author}
                      </footer>
                    </blockquote>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className='-left-9' />
          <CarouselNext className='-right-9' />
        </Carousel>
      </section>

      <section className='mt-10 flex min-h-16 items-center justify-between border-t border-border text-xs text-muted-foreground'>
        <span>Matias Gimenez</span>
        <div className='flex items-center gap-4'>
          <Link
            href='https://github.com/justmatias'
            target='_blank'
            aria-label='GitHub'
            className='transition-colors hover:text-primary'
          >
            <GitHubLogoIcon className='h-5 w-5' />
          </Link>
          <Link
            href='https://www.linkedin.com/in/matiagimenez/'
            target='_blank'
            aria-label='LinkedIn'
            className='transition-colors hover:text-primary'
          >
            <LinkedInLogoIcon className='h-5 w-5' />
          </Link>
        </div>
      </section>
    </footer>
  );
};
