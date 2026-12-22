import { SkillCard } from '@/components/features/skills/skills-card';
import type { Skill } from '@/models/skill';

interface SkillSectionProps {
  title: string;
  skills: Skill[];
}

export const SkillSection = ({ title, skills }: SkillSectionProps) => (
  <section className='mb-10 border-t border-border pt-6'>
    <h3 className='mb-5 font-serif text-2xl font-normal text-foreground'>
      {title}
    </h3>
    <div className='grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5'>
      {skills.map((skill) => (
        <SkillCard key={skill.name} {...skill} />
      ))}
    </div>
  </section>
);
