import Logos, { LogoContainer } from '@/components/features/shared/logos';
import { ArrowTopRightIcon, GitHubLogoIcon } from '@radix-ui/react-icons';
import Link from 'next/link';
import type { TechKey } from '@/components/features/shared/logos';

interface ProjectCardProps {
  name: string;
  description: string;
  demo?: string | null;
  repository: string;
  stack: TechKey[];
  category?: string | null;
  featured?: boolean;
}

export function ProjectCard({
  name,
  description,
  demo,
  repository,
  stack,
  category,
  featured = false,
}: ProjectCardProps) {
  if (featured) {
    return (
      <article className='rounded-lg border border-border bg-card p-6 transition-colors hover:border-primary/50 sm:p-8'>
        <p className='text-xs font-semibold uppercase tracking-[0.18em] text-primary'>
          Featured{category ? ` - ${category}` : ''}
        </p>
        <h3 className='mt-2 font-serif text-2xl font-normal text-foreground sm:text-3xl'>
          {name}
        </h3>
        <p className='mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base'>
          {description}
        </p>
        <div className='mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5'>
          <div className='flex flex-wrap items-center gap-2'>
            {stack.map((tech: TechKey) => {
              const Logo = Logos[tech];
              if (!Logo) return null;
              return (
                <LogoContainer className='h-9 w-9' key={tech}>
                  <Logo className='h-5 w-5' />
                </LogoContainer>
              );
            })}
          </div>
          <div className='flex items-center gap-5 text-sm font-medium'>
            {demo && (
              <Link
                href={demo}
                target='_blank'
                className='inline-flex items-center gap-1 text-primary hover:underline'
              >
                Live / Docs
                <ArrowTopRightIcon className='h-4 w-4' />
              </Link>
            )}
            <Link
              href={repository}
              target='_blank'
              className='inline-flex items-center gap-1.5 text-foreground hover:text-primary'
            >
              <GitHubLogoIcon className='h-4 w-4' />
              Repository
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className='flex flex-col justify-between border-t border-border pt-5 transition-colors hover:border-primary/60'>
      <div>
        <div className='flex items-baseline justify-between gap-3'>
          <h3 className='font-serif text-xl font-normal text-foreground'>
            {name}
          </h3>
          {category && (
            <span className='text-[11px] font-semibold uppercase tracking-[0.12em] text-primary'>
              {category}
            </span>
          )}
        </div>
        <p className='mt-2 text-sm leading-relaxed text-muted-foreground'>
          {description}
        </p>
      </div>
      <div className='mt-5 flex flex-wrap items-center justify-between gap-3'>
        <div className='flex flex-wrap items-center gap-1.5'>
          {stack.map((tech: TechKey) => {
            const Logo = Logos[tech];
            if (!Logo) return null;
            return (
              <LogoContainer className='h-8 w-8' key={tech}>
                <Logo className='h-4 w-4' />
              </LogoContainer>
            );
          })}
        </div>
        <div className='flex items-center gap-4 text-xs font-semibold'>
          {demo && (
            <Link
              href={demo}
              target='_blank'
              className='inline-flex items-center gap-0.5 text-primary hover:underline'
            >
              Live / Docs
              <ArrowTopRightIcon className='h-3.5 w-3.5' />
            </Link>
          )}
          <Link
            href={repository}
            target='_blank'
            className='inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground'
          >
            <GitHubLogoIcon className='h-3.5 w-3.5' />
            Repo
          </Link>
        </div>
      </div>
    </article>
  );
}
