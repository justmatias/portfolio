import Logos from '@/components/features/shared/logos';
import Link from 'next/link';
import * as motion from 'framer-motion/client';
import type { TechKey } from '@/components/features/shared/logos';

interface SkillCardProps {
  name: string;
  icon: TechKey;
  url: string;
}

export const SkillCard = ({ name, icon, url }: SkillCardProps) => {
  const Logo = Logos[icon];
  return (
    <motion.article whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
      <Link href={url} target='_blank' className='block h-full'>
        <div className='flex h-full flex-col items-center justify-center gap-3 rounded-lg border border-border bg-card p-4 transition-colors duration-200 hover:border-primary/60 hover:bg-secondary/60'>
          <Logo className='h-10 w-10 text-foreground' />
          <h4 className='text-center text-sm font-medium text-foreground'>
            {name}
          </h4>
        </div>
      </Link>
    </motion.article>
  );
};
