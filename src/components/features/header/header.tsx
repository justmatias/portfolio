'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ThemeToggle } from '@/components/features/header/theme-toggle';
import { BLOG_URL } from '@/lib/constants';
import { MenuButton } from '@/components/features/header/menu-button';

const links = [
  { href: '/', label: 'Profile' },
  { href: '/projects', label: 'Projects' },
  { href: '/skills', label: 'Skills' },
  { href: '/resources', label: 'Resources' },
  { href: BLOG_URL, label: 'Blog', external: true },
];

export const Header = () => {
  const pathname = usePathname();
  const [show, setShow] = React.useState<boolean>(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <header className='sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm'>
      <motion.div
        style={{ scaleX }}
        className='fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-primary'
      />
      <div className='flex min-h-20 items-center justify-between'>
        <h1 className='font-serif text-2xl font-semibold tracking-tight text-foreground lg:text-3xl'>
          <Link
            href='/'
            onClick={() => setShow(false)}
            className='transition-colors hover:text-primary'
          >
            Matias Gimenez
          </Link>
        </h1>

        <nav className='flex items-center gap-2'>
          <ul className='hidden items-center gap-7 text-sm font-medium md:flex'>
            {links.map(({ href, label, external }) => {
              const isActive = pathname === href;
              return (
                <li key={href} className='relative py-1'>
                  <Link
                    href={href}
                    target={external ? '_blank' : undefined}
                    className={`transition-colors hover:text-foreground ${
                      isActive
                        ? 'font-semibold text-primary'
                        : 'text-muted-foreground'
                    }`}
                  >
                    {label}
                  </Link>
                  {isActive && (
                    <motion.span
                      layoutId='nav-underline'
                      className='absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-primary'
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 32,
                      }}
                    />
                  )}
                </li>
              );
            })}
            <li>
              <ThemeToggle />
            </li>
          </ul>

          <div className='flex items-center gap-1 md:hidden'>
            <ThemeToggle />
            <MenuButton show={show} setShow={setShow} />
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {show && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className='overflow-hidden border-t border-border md:hidden'
          >
            <ul className='flex flex-col divide-y divide-border py-2'>
              {links.map(({ href, label, external }) => {
                const isActive = pathname === href;
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      target={external ? '_blank' : undefined}
                      onClick={() => setShow(false)}
                      className={`flex items-center justify-between py-3.5 text-base font-medium transition-colors ${
                        isActive
                          ? 'text-primary'
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      <span>{label}</span>
                      {isActive && (
                        <span className='h-1.5 w-1.5 rounded-full bg-primary' />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
