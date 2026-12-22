'use client';

import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ProjectCard } from '@/components/features/projects/project-card';
import type { TechKey } from '@/components/features/shared/logos';

export interface ProjectItem {
  name: string;
  description: string;
  demo?: string | null;
  repository: string;
  stack: TechKey[];
  category?: string | null;
  featured?: boolean;
  order?: number | null;
}

interface ProjectsGridProps {
  projects: ProjectItem[];
}

export function ProjectsGrid({ projects }: ProjectsGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const unique = new Set<string>();
    for (const project of projects) {
      if (project.category) unique.add(project.category);
    }
    return ['All', ...Array.from(unique)];
  }, [projects]);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  const leadProject =
    selectedCategory === 'All'
      ? (filtered.find((p) => p.featured) ?? filtered[0])
      : undefined;
  const remainingProjects = leadProject
    ? filtered.filter((p) => p !== leadProject)
    : filtered;

  return (
    <>
      {categories.length > 1 && (
        <div
          className='mb-8 flex flex-wrap gap-2'
          role='tablist'
          aria-label='Filter projects by category'
        >
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                role='tab'
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      {leadProject && (
        <motion.section
          layout
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className='mb-10'
        >
          <ProjectCard
            name={leadProject.name}
            description={leadProject.description}
            demo={leadProject.demo}
            repository={leadProject.repository}
            stack={leadProject.stack}
            category={leadProject.category}
            featured
          />
        </motion.section>
      )}

      {remainingProjects.length > 0 && (
        <section className='grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2'>
          {remainingProjects.map((project, index) => (
            <motion.div
              key={project.name}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: index * 0.04 }}
            >
              <ProjectCard
                name={project.name}
                description={project.description}
                demo={project.demo}
                repository={project.repository}
                stack={project.stack}
                category={project.category}
              />
            </motion.div>
          ))}
        </section>
      )}
    </>
  );
}
