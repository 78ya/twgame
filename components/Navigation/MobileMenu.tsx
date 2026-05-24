'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils/cn';
import type { NavItem } from './Menu';

interface MobileMenuProps {
  items: NavItem[];
  loading: boolean;
}

export function MobileMenu({ items, loading }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  if (loading) {
    return (
      <div className="md:hidden">
        <div className="h-8 w-8 bg-gray-200 dark:bg-gray-700 rounded-md animate-pulse" />
      </div>
    );
  }

  return (
    <div className="md:hidden relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "p-2 rounded-md bg-gray-100 dark:bg-gray-700",
          "text-gray-700 dark:text-gray-300",
          "hover:bg-gray-200 dark:hover:bg-gray-600",
          "transition-all duration-300"
        )}
        aria-label="菜单"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          {isOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {isOpen && (
        <div className={cn(
          "absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800",
          "rounded-md shadow-lg border border-gray-200 dark:border-gray-700",
          "py-1 z-50"
        )}>
          {items.map((item) => (
            <a
              key={item.id}
              href={item.url}
              onClick={() => setIsOpen(false)}
              className={cn(
                "block px-4 py-2 text-sm",
                "text-gray-900 dark:text-gray-100",
                "hover:bg-gray-100 dark:hover:bg-gray-700",
                "transition-colors"
              )}
            >
              {item.name}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
