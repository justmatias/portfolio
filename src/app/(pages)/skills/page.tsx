import React from 'react';
import { SkillSection } from '@/components/features/skills/skills-section';
import { getSkillsByCategory } from '@/lib/queries/skills';

export default async function Page() {
  const { frontend, backend, devops } = await getSkillsByCategory();

  return (
    <section className='grow py-10 md:py-14'>
      <section className='mb-8 max-w-2xl'>
        <p className='mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary'>
          Capabilities
        </p>
        <h2 className='font-serif text-4xl font-normal tracking-tight text-foreground'>
          Tech Stack
        </h2>
        <p className='mt-3 text-base leading-relaxed text-muted-foreground'>
          Tools and technologies I use to build backend services, AI workflows,
          and developer tooling.
        </p>
      </section>

      <SkillSection title='Backend' skills={backend} />
      <SkillSection title='DevOps' skills={devops} />
      <SkillSection title='Frontend' skills={frontend} />
    </section>
  );
}
