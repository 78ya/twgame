'use client';

import { useTheme } from '@/hooks/useTheme';

export function ThemeToggle() {
  const { isDark, toggleTheme, transitioning } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className={`theme-toggle-btn p-2 rounded-md bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300 ${
        transitioning ? 'rotated' : ''
      }`}
      title={isDark ? '切换到浅色主题' : '切换到深色主题'}
    >
      {isDark ? (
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
  );
}
