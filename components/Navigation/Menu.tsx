'use client';

import { cn } from '@/lib/utils/cn';

export interface NavItem {
  id: number;
  name: string;
  url: string;
  order: number;
  isActive: boolean;
}

interface MenuProps {
  items: NavItem[];
  loading: boolean;
}

export function Menu({ items, loading }: MenuProps) {
  if (loading) {
    return (
      <div className="hidden md:flex items-baseline space-x-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="animate-pulse">
            <div className="h-6 w-20 bg-gray-200 dark:bg-gray-700 rounded-md"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="hidden md:flex items-baseline space-x-4">
      {items.map((item) => (
        <a
          key={item.id}
          href={item.url}
          className={cn(
            "text-gray-900 dark:text-gray-100 hover:text-blue-600 dark:hover:text-blue-400",
            "px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
          )}
        >
          {item.name}
        </a>
      ))}
    </div>
  );
}
