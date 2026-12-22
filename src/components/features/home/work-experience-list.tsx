import React from 'react';
import { Badge } from '@/components/ui/badge';
import type { WorkExperience } from '@/models/experience';
import { ArrowTopRightIcon } from '@radix-ui/react-icons';
import Link from 'next/link';

interface WorkExperienceListProps {
  experiences: WorkExperience[];
}

export const WorkExperienceList = ({
  experiences,
}: WorkExperienceListProps) => {
  return (
    <section className='border-t border-border py-12'>
      <div className='mb-8'>
        <p className='text-xs font-semibold uppercase tracking-[0.18em] text-primary'>
          Career
        </p>
        <h2 className='mt-1 font-serif text-3xl font-normal text-foreground'>
          Work Experience
        </h2>
      </div>
      <ol className='space-y-8 border-l border-border pl-6'>
        {experiences.map(
          ({ title, company, since, to, description, labels, url }) => (
            <li key={`${company}-${title}`} className='relative'>
              <span className='absolute -left-[29px] top-2 h-2.5 w-2.5 rounded-full border-2 border-background bg-primary' />
              <div className='flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline'>
                <h3 className='font-serif text-xl font-medium text-foreground'>
                  {title}
                </h3>
                <span className='text-xs font-medium tracking-wide text-muted-foreground'>
                  {since} - {to}
                </span>
              </div>
              <Link
                href={url}
                target='_blank'
                className='mt-0.5 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline'
              >
                {company}
                <ArrowTopRightIcon className='h-3.5 w-3.5' />
              </Link>
              <p className='mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base'>
                {description}
              </p>
              <div className='mt-4 flex flex-wrap gap-1.5'>
                {labels.map((text) => (
                  <Badge
                    variant='secondary'
                    className='font-normal text-muted-foreground'
                    key={text}
                  >
                    {text}
                  </Badge>
                ))}
              </div>
            </li>
          )
        )}
      </ol>
    </section>
  );
};
