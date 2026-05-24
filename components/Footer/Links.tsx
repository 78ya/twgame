'use client';

import { cn } from '@/lib/utils/cn';
import Link from 'next/link';

interface LinkGroup {
  title: string;
  links: { label: string; href: string }[];
}

const LINK_GROUPS: LinkGroup[] = [
  {
    title: '服务',
    links: [
      { label: '新手指南', href: '/guide' },
      { label: '服务器规则', href: '/rules' },
      { label: '常见问题', href: '/faq' },
    ],
  },
  {
    title: '关于',
    links: [
      { label: '关于我们', href: '/about' },
      { label: '联系我们', href: '/contact' },
    ],
  },
  {
    title: '法务',
    links: [
      { label: '服务条款', href: '/legal' },
      { label: '隐私政策', href: '/legal/privacy' },
      { label: '未成年保护', href: '/legal/minor' },
    ],
  },
];

interface LinksProps {
  className?: string;
}

export function Links({ className }: LinksProps) {
  return (
    <div className={cn('grid grid-cols-1 sm:grid-cols-3 gap-8', className)}>
      {LINK_GROUPS.map((group) => (
        <div key={group.title}>
          <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4 uppercase tracking-wider">
            {group.title}
          </h3>
          <ul className="space-y-3">
            {group.links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-sm"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
