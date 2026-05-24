/**
 * 服务器状态信息
 */
export interface ServerInfo {
  online: boolean;
  playerCount: number;
  maxPlayers: number;
  tps: number;
  uptime: string;
}

/**
 * 服务器内存使用情况
 */
export interface MemoryUsage {
  used: number;
  total: number;
}

/**
 * 在线玩家信息
 */
export interface OnlinePlayer {
  uuid: string;
  username: string;
}

/**
 * 单个服务器的详细信息
 */
export interface Server {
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
    memoryUsage: MemoryUsage;
    onlinePlayers: OnlinePlayer[];
    recordedAt: string;
  };
}

/**
 * 服务器列表 API 响应类型
 */
export interface ServersResponse {
  success: boolean;
  data: Server[];
}

/**
 * 玩家统计数据点
 */
export interface PlayerStatsDataPoint {
  time: string;
  players: number;
  timestamp: number;
}

/**
 * 玩家统计 API 响应类型
 */
export interface PlayerStatsResponse {
  success: boolean;
  data: PlayerStatsDataPoint[];
  period: string;
  generatedAt: string;
}

/**
 * 在线玩家会话信息
 */
export interface PlayerSession {
  id: string;
  playerId: string;
  serverId: string;
  serverName: string;
  mcUuid: string;
  username: string;
  loginAt: string;
}

/**
 * 在线玩家列表 API 响应类型
 */
export interface OnlinePlayersResponse {
  success: boolean;
  data: PlayerSession[];
  count: number;
}
