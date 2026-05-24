'use client';

import { cn } from '@/lib/utils/cn';
import { Links } from './Links';
import { Copyright } from './Copyright';

interface FooterProps {
  className?: string;
}

export function Footer({ className }: FooterProps) {
  return (
    <footer className={cn('bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800', className)}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Links />
        <Copyright />
      </div>
    </footer>
  );
}
