import { apiClient } from './client';
import type { NavigationItem, NavigationResponse } from '@/lib/types/navigation';

/**
 * 获取导航菜单列表
 * @returns 导航菜单项数组
 */
export async function getNavigation(): Promise<NavigationItem[]> {
  const response = await apiClient.get<NavigationResponse>('/api/navigation');
  return response.data;
}
