'use client';

import { useState, useEffect, useCallback } from 'react';
import { Header } from './Header';
import { Menu } from './Menu';
import { ThemeToggle } from './ThemeToggle';
import { MobileMenu } from './MobileMenu';
import AccountBindingModal from '@/app/components/AccountBindingModal';

// 导航菜单数据类型
interface NavigationItem {
  id: number;
  name: string;
  url: string;
  order: number;
  isActive: boolean;
}

const DEFAULT_NAV_ITEMS: NavigationItem[] = [
  { id: 1, name: "首页", url: "/", order: 1, isActive: true },
  { id: 2, name: "新手指南", url: "/guide", order: 2, isActive: true },
  { id: 3, name: "服务器特色", url: "/features", order: 3, isActive: true },
  { id: 4, name: "法务与隐私", url: "/legal", order: 4, isActive: true }
];

export function Navigation() {
  const [showAccountModal, setShowAccountModal] = useState(false);
  const [navigationItems, setNavigationItems] = useState<NavigationItem[]>([]);
  const [loading, setLoading] = useState(true);

  // 获取导航菜单数据
  useEffect(() => {
    const fetchNavigationData = async () => {
      try {
        const response = await fetch('/api/navigation');
        const result = await response.json();

        if (result.success && result.data) {
          const items = result.data.map((item: { id: string; name: string; url: string; navOrder?: number; order?: number; isActive: boolean }) => ({
            id: parseInt(item.id, 10),
            name: item.name,
            url: item.url,
            order: item.navOrder ?? item.order ?? 1,
            isActive: item.isActive,
          }));
          setNavigationItems(items);
        } else {
          console.error('获取导航数据失败:', result.error);
          setNavigationItems(DEFAULT_NAV_ITEMS);
        }
      } catch (error) {
        console.error('获取导航数据时发生错误:', error);
        setNavigationItems(DEFAULT_NAV_ITEMS);
      } finally {
        setLoading(false);
      }
    };

    fetchNavigationData();
  }, []);

  const handleCloseModal = useCallback(() => {
    setShowAccountModal(false);
  }, []);

  return (
    <>
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 nav-transition" style={{ transition: 'all 0.3s ease' }}>
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Header />
              <div className="hidden md:block ml-10">
                <Menu items={navigationItems} loading={loading} />
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <ThemeToggle />
              <button
                onClick={() => setShowAccountModal(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
              >
                绑定账号
              </button>
              <MobileMenu items={navigationItems} loading={loading} />
            </div>
          </div>
        </nav>
      </header>

      <AccountBindingModal
        isOpen={showAccountModal}
        onClose={handleCloseModal}
      />
    </>
  );
}

export type { NavigationItem };
export { type NavItem } from './Menu';
