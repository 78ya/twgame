/**
 * FastAPI 后端 API 客户端
 * 统一封装所有对 twgame-fastapi 的 HTTP 请求
 */

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://119.91.5.67:8010';

class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private async request<T>(path: string, options?: RequestInit): Promise<T> {
    const url = `${this.baseUrl}${path}`;
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ detail: response.statusText }));
      throw new Error(error.detail || `请求失败: ${response.status}`);
    }

    return response.json();
  }

  // ========== 导航菜单 ==========
  async getNavigation() {
    return this.request<{
      success: boolean;
      data: Array<{ id: string; name: string; url: string; navOrder: number; isActive: boolean }>;
    }>('/api/navigation');
  }

  // ========== 服务器 ==========
  async getServers() {
    return this.request<{
      success: boolean;
      data: Array<{
        id: string;
        name: string;
        serverInterface: string;
        port: number;
        maxPlayers: number;
        description: string;
        serverVersion: string;
        isActive: boolean;
        latestStats?: {
          playerCount: number;
          tps: number;
          memoryUsage: { used: number; total: number };
          onlinePlayers: Array<{ uuid: string; username: string }>;
          recordedAt: string;
        };
      }>;
    }>('/api/servers');
  }

  // ========== 玩家统计 ==========
  async getPlayerStats(period: '24h' | '7d' = '24h') {
    return this.request<{
      success: boolean;
      data: Array<{ time: string; players: number; timestamp: number }>;
      period: string;
      generatedAt: string;
    }>(`/api/player-stats?period=${period}`);
  }

  // ========== 玩家会话 ==========
  async getOnlinePlayers() {
    return this.request<{
      success: boolean;
      data: Array<{
        id: string;
        playerId: string;
        serverId: string;
        serverName: string;
        mcUuid: string;
        username: string;
        loginAt: string;
      }>;
      count: number;
    }>('/api/sessions/online');
  }
}

export const api = new ApiClient(API_BASE);
