/**
 * 导航菜单项类型
 */
export interface NavigationItem {
  id: string;
  label: string;
  href: string;
  icon?: string;
}

/**
 * 导航菜单 API 响应类型
 */
export interface NavigationResponse {
  success: boolean;
  data: NavigationItem[];
}
