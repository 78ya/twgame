'use client';

import { cn } from '@/lib/utils/cn';

interface CopyrightProps {
  className?: string;
}

export function Copyright({ className }: CopyrightProps) {
  return (
    <div className={cn('pt-8 mt-8 border-t border-gray-200 dark:border-gray-700 text-center', className)}>
      <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">
        TWGAME © 2024
      </p>
      <p className="text-gray-500 dark:text-gray-500 text-xs">
        基于 Minecraft 构建
      </p>
      <p className="text-gray-400 dark:text-gray-600 text-xs mt-1">
        备案号：xxxxxx
      </p>
    </div>
  );
}
