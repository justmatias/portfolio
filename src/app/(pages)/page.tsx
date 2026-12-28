import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRightIcon,
  GitHubLogoIcon,
  LinkedInLogoIcon,
} from '@radix-ui/react-icons';
import { buttonVariants } from '@/components/ui/button';
import { LatestPosts } from '@/components/features/home/latest-posts';
import { WorkExperienceList } from '@/components/features/home/work-experience-list';
import { ProjectCard } from '@/components/features/projects/project-card';
import { avatar } from '@/assets/images';
import { getExperience } from '@/lib/queries/experience';
import { getPosts } from '@/lib/queries/posts';
import { getProjects } from '@/lib/queries/projects';

export default async function Home() {
  const [experiences, projects, posts] = await Promise.all([
    getExperience(),
    getProjects(),
    getPosts(),
  ]);

  const highlightedProjects = projects
    .filter((p) => p.active)
    .sort((a, b) => {
      if (Boolean(a.featured) !== Boolean(b.featured)) {
        return a.featured ? -1 : 1;
      }
      return (a.order ?? 999) - (b.order ?? 999);
    })
    .slice(0, 3);

  return (
    <>
      <section className='py-12 md:py-16'>
        <p className='mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary'>
          Software Engineer - PwC AI Services
        </p>
        <div className='grid grid-cols-1 items-start gap-8 md:grid-cols-[1.5fr_1fr] md:gap-12'>
          <div>
            <h2 className='font-serif text-4xl font-normal leading-[1.12] tracking-tight text-foreground sm:text-5xl'>
              Crafting clear backend systems and thoughtful tools for the AI
              era.
            </h2>
            <p className='mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg'>
              Based in Argentina, I build Python backend services, FastAPI
              libraries, and developer tooling. Graduated as a Programmer
              Analyst and currently completing my Bachelor&apos;s degree in
              Information Systems at UNLu.
            </p>
            <div className='mt-7 flex flex-wrap items-center gap-3'>
              <Link
                href='/projects'
                className={buttonVariants({ variant: 'default' })}
              >
                View Projects
                <ArrowRightIcon className='ml-1.5 h-4 w-4' />
              </Link>
              <Link
                href='https://github.com/justmatias'
                target='_blank'
                className={buttonVariants({ variant: 'outline' })}
              >
                <GitHubLogoIcon className='mr-2 h-4 w-4' />
                GitHub
              </Link>
              <Link
                href='https://www.linkedin.com/in/matiagimenez/'
                target='_blank'
                className={buttonVariants({ variant: 'outline' })}
              >
                <LinkedInLogoIcon className='mr-2 h-4 w-4' />
                LinkedIn
              </Link>
            </div>
          </div>

          <aside className='flex flex-col gap-6 border-t border-border pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-1'>
            <div className='flex items-center gap-4'>
              <Image
                priority={true}
                src={avatar}
                width={72}
                height={72}
                className='h-16 w-16 rounded-full border border-border object-cover'
                alt='Matias Gimenez'
              />
              <div>
                <p className='font-serif text-lg font-medium text-foreground'>
                  Matias Gimenez
                </p>
                <p className='text-sm text-muted-foreground'>
                  Buenos Aires, Argentina
                </p>
              </div>
            </div>
            <blockquote className='border-l-2 border-primary pl-4 font-serif text-base italic leading-relaxed text-foreground/90'>
              &ldquo;In the face of ambiguity, refuse the temptation to
              guess.&rdquo;
              <cite className='mt-2 block font-sans text-xs not-italic text-muted-foreground'>
                - Tim Peters, The Zen of Python
              </cite>
            </blockquote>
          </aside>
        </div>
      </section>

      {highlightedProjects.length > 0 && (
        <section className='border-t border-border py-12'>
          <div className='mb-8 flex items-end justify-between gap-4'>
            <div>
              <p className='text-xs font-semibold uppercase tracking-[0.18em] text-primary'>
                Selected Work
              </p>
              <h2 className='mt-1 font-serif text-3xl font-normal text-foreground'>
                Recent Projects
              </h2>
            </div>
            <Link
              href='/projects'
              className='inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline'
            >
              All projects
              <ArrowRightIcon className='h-4 w-4' />
            </Link>
          </div>
          <div className='grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-3'>
            {highlightedProjects.map(
              ({ name, description, demo, repository, stack, category }) => (
                <ProjectCard
                  key={name}
                  name={name}
                  description={description}
                  demo={demo}
                  repository={repository}
                  stack={stack}
                  category={category}
                />
              )
            )}
          </div>
        </section>
      )}

      {posts.length > 0 && <LatestPosts posts={posts.slice(0, 3)} />}

      <WorkExperienceList experiences={experiences} />
    </>
  );
}
