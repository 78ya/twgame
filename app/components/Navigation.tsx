'use client';

import { useState, useEffect } from 'react';
import AccountBindingModal from "./AccountBindingModal";

export default function Navigation() {
  const [showAccountModal, setShowAccountModal] = useState(false);
  const [isDarkTheme, setIsDarkTheme] = useState(true);
  const [themeTransitioning, setThemeTransitioning] = useState(false);

  // 初始化主题状态
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme === 'dark' || (!savedTheme && prefersDark);

    setIsDarkTheme(initialTheme);

    // 确保初始主题正确应用
    const html = document.documentElement;
    if (initialTheme) {
      html.classList.add('dark');
      html.setAttribute('data-theme', 'dark');
    } else {
      html.classList.remove('dark');
      html.setAttribute('data-theme', 'light');
    }
  }, []);

  // 主题切换函数
  const toggleTheme = () => {
    setThemeTransitioning(true);

    const newTheme = !isDarkTheme;
    setIsDarkTheme(newTheme);

    // 添加过渡类
    document.documentElement.classList.add('theme-transition');

    // 切换主题 - 强制应用
    const html = document.documentElement;
    if (newTheme) {
      html.classList.add('dark');
      html.setAttribute('data-theme', 'dark');
    } else {
      html.classList.remove('dark');
      html.setAttribute('data-theme', 'light');
    }

    // 保存到本地存储
    localStorage.setItem('theme', newTheme ? 'dark' : 'light');

    // 强制触发重绘
    void html.offsetHeight;

    // 移除过渡类
    setTimeout(() => {
      setThemeTransitioning(false);
      document.documentElement.classList.remove('theme-transition');
    }, 300);
  };

  return (
    <>
      {/* 导航栏 */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 nav-transition" style={{ transition: 'all 0.3s ease' }}>
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-xl font-bold text-blue-600 dark:text-blue-400">TWGAME</h1>
              </div>
              <div className="hidden md:block ml-10">
                <div className="flex items-baseline space-x-4">
                  <a href="/" className="text-gray-900 dark:text-gray-100 hover:text-blue-600 dark:hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium">首页</a>
                  <a href="/guide" className="text-gray-900 dark:text-gray-100 hover:text-blue-600 dark:hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium">新手指南</a>
                  <a href="/features" className="text-gray-900 dark:text-gray-100 hover:text-blue-600 dark:hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium">服务器特色</a>
                  <a href="/legal" className="text-gray-900 dark:text-gray-100 hover:text-blue-600 dark:hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium">法务与隐私</a>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {/* 主题切换按钮 */}
              <button
                onClick={toggleTheme}
                className={`theme-toggle-btn p-2 rounded-md bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300 ${
                  themeTransitioning ? 'rotated' : ''
                }`}
                title={isDarkTheme ? '切换到浅色主题' : '切换到深色主题'}
              >
                {isDarkTheme ? (
                  // 月亮图标 (当前是深色主题，点击切换到浅色)
                  <svg className="w-5 h-5 text-transition" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"></path>
                  </svg>
                ) : (
                  // 太阳图标 (当前是浅色主题，点击切换到深色)
                  <svg className="w-5 h-5 text-transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="5" strokeWidth="2"/>
                    <path strokeWidth="2" d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
                  </svg>
                )}
              </button>
              {/* 账号绑定 */}
              <button
                onClick={() => setShowAccountModal(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
              >
                绑定账号
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* 账号绑定模态框 */}
      <AccountBindingModal
        isOpen={showAccountModal}
        onClose={() => setShowAccountModal(false)}
      />

    </>
  );
}
