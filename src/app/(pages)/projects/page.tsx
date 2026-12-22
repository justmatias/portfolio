import React from 'react';
import { ProjectsGrid } from '@/components/features/projects/projects-grid';
import { getProjects } from '@/lib/queries/projects';

export default async function Page() {
  const projects = await getProjects();
  const activeProjects = projects
    .filter((p) => p.active)
    .sort((a, b) => {
      if (Boolean(a.featured) !== Boolean(b.featured)) {
        return a.featured ? -1 : 1;
      }
      return (a.order ?? 999) - (b.order ?? 999);
    })
    .map(
      ({
        name,
        description,
        demo,
        repository,
        stack,
        category,
        featured,
        order,
      }) => ({
        name,
        description,
        demo: demo ?? null,
        repository,
        stack,
        category: category ?? null,
        featured: Boolean(featured),
        order: order ?? null,
      })
    );

  return (
    <div className='py-10 md:py-14'>
      <section className='mb-8 max-w-2xl'>
        <p className='mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary'>
          Selected Work
        </p>
        <h2 className='font-serif text-4xl font-normal tracking-tight text-foreground'>
          Projects
        </h2>
        <p className='mt-3 text-base leading-relaxed text-muted-foreground'>
          A curated collection of backend libraries, developer tools, and AI
          experiments. Each entry links to its source repository and live
          documentation or deployment when available.
        </p>
      </section>

      <ProjectsGrid projects={activeProjects} />
    </div>
  );
}
