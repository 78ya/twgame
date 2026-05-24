import { apiClient } from './client';
import type {
  Server,
  ServersResponse,
  PlayerStatsResponse,
  PlayerStatsDataPoint,
  OnlinePlayersResponse,
  PlayerSession,
} from '@/lib/types/server';

/**
 * 获取服务器列表
 * @returns 服务器数组
 */
export async function getServers(): Promise<Server[]> {
  const response = await apiClient.get<ServersResponse>('/api/servers');
  return response.data;
}

/**
 * 获取玩家统计数据
 * @param period - 统计周期 ('24h' | '7d')
 * @returns 玩家统计数据点数组
 */
export async function getPlayerStats(
  period: '24h' | '7d' = '24h'
): Promise<PlayerStatsDataPoint[]> {
  const response = await apiClient.get<PlayerStatsResponse>(
    `/api/player-stats?period=${period}`
  );
  return response.data;
}

/**
 * 获取当前在线玩家列表
 * @returns 在线玩家数组
 */
export async function getOnlinePlayers(): Promise<PlayerSession[]> {
  const response = await apiClient.get<OnlinePlayersResponse>('/api/sessions/online');
  return response.data;
}
