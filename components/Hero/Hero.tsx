'use client';

import { cn } from '@/lib/utils/cn';
import { Banner } from './Banner';
import { QuickJoin } from './QuickJoin';

interface HeroProps {
  className?: string;
}

export function Hero({ className }: HeroProps) {
  return (
    <section className={cn('space-y-8', className)}>
      <Banner />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2" />
          <div>
            <QuickJoin />
          </div>
        </div>
      </div>
    </section>
  );
}
