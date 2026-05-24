'use client';

import { cn } from '@/lib/utils/cn';

interface Tag {
  label: string;
  bgColor: string;
  textColor: string;
}

const TAGS: Tag[] = [
  { label: '生存服', bgColor: 'bg-green-100 dark:bg-green-900', textColor: 'text-green-800 dark:text-green-200' },
  { label: '创造服', bgColor: 'bg-blue-100 dark:bg-blue-900', textColor: 'text-blue-800 dark:text-blue-200' },
  { label: '小游戏', bgColor: 'bg-purple-100 dark:bg-purple-900', textColor: 'text-purple-800 dark:text-purple-200' },
  { label: 'PVP', bgColor: 'bg-orange-100 dark:bg-orange-900', textColor: 'text-orange-800 dark:text-orange-200' },
];

interface BannerProps {
  className?: string;
}

export function Banner({ className }: BannerProps) {
  return (
    <section
      className={cn(
        'relative overflow-hidden rounded-2xl',
        'bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700',
        'dark:from-blue-800 dark:via-purple-800 dark:to-indigo-900',
        'text-white py-16 px-8 text-center',
        className
      )}
    >
      {/* 背景装饰 */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-yellow-300 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
          欢迎来到 TWGAME
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-2xl mx-auto">
          探索无限的 Minecraft 冒险世界
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {TAGS.map((tag) => (
            <span
              key={tag.label}
              className={cn(
                'px-4 py-1.5 rounded-full text-sm font-medium',
                'backdrop-blur-sm bg-white/10',
                'border border-white/20',
                'transition-transform hover:scale-105',
                tag.bgColor,
                tag.textColor
              )}
            >
              {tag.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
