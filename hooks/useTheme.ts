'use client';
import { useState, useCallback } from 'react';

function getInitialTheme(): boolean {
  if (typeof window === 'undefined') return true;
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  return savedTheme === 'dark' || (!savedTheme && prefersDark);
}

function applyTheme(isDark: boolean): void {
  const html = document.documentElement;
  if (isDark) {
    html.classList.add('dark');
    html.setAttribute('data-theme', 'dark');
  } else {
    html.classList.remove('dark');
    html.setAttribute('data-theme', 'light');
  }
}

export function useTheme() {
  const [isDark, setIsDark] = useState(getInitialTheme);
  const [transitioning, setTransitioning] = useState(false);

  // 初始化主题到 DOM
  if (typeof window !== 'undefined') {
    applyTheme(isDark);
  }

  const toggleTheme = useCallback(() => {
    setTransitioning(true);
    const newTheme = !isDark;
    setIsDark(newTheme);
    document.documentElement.classList.add('theme-transition');
    applyTheme(newTheme);
    localStorage.setItem('theme', newTheme ? 'dark' : 'light');
    void document.documentElement.offsetHeight;
    setTimeout(() => {
      setTransitioning(false);
      document.documentElement.classList.remove('theme-transition');
    }, 300);
  }, [isDark]);

  return { isDark, toggleTheme, transitioning };
}
