'use client';

import { useState, useEffect, useCallback } from 'react';
import { StatsCard } from './StatsCard';
import { ServerStatus, type Server } from './ServerStatus';
import { PlayerChart } from './PlayerChart';

// API返回的数据类型
interface ServerData {
  success: boolean;
  data?: {
    totalServers: number;
    onlineServers: number;
    totalPlayers: number;
    totalMaxPlayers: number;
    avgTps: number;
    allPlayers: string[];
    servers: Server[];
  };
  timestamp: string;
  error?: string;
}

// 组件内部使用的状态类型
interface LiveStatsState {
  totalPlayers: number;
  totalMaxPlayers: number;
  avgTps: number;
  servers: Server[];
  loading: boolean;
  error: string | null;
  selectedServer: number | null;
}

export function LiveStats() {
  const [state, setState] = useState<LiveStatsState>({
    totalPlayers: 0,
    totalMaxPlayers: 0,
    avgTps: 0,
    servers: [],
    loading: true,
    error: null,
    selectedServer: null
  });

  const [chartPeriod, setChartPeriod] = useState<'24h' | '7d'>('24h');
  const [lastUpdate, setLastUpdate] = useState(new Date());

  // 获取服务器数据的函数
  const fetchServerData = useCallback(async () => {
    try {
      const response = await fetch('/api/servers');
      const data: ServerData = await response.json();

      if (data.success && data.data) {
        const serverData = data.data;
        setState(prev => ({
          ...prev,
          totalPlayers: serverData.totalPlayers,
          totalMaxPlayers: serverData.totalMaxPlayers,
          avgTps: serverData.avgTps,
          servers: serverData.servers,
          loading: false,
          error: null
        }));
        setLastUpdate(new Date());
      } else {
        setState(prev => ({
          ...prev,
          loading: false,
          error: data.error || '获取数据失败'
        }));
      }
    } catch (error) {
      console.error('获取服务器数据失败:', error);
      setState(prev => ({
        ...prev,
        loading: false,
        error: '网络错误，请稍后重试'
      }));
    }
  }, []);

  // 组件挂载时获取数据，并设置定时更新
  useEffect(() => {
    fetchServerData();

    const interval = setInterval(() => {
      fetchServerData();
    }, 30000);

    return () => clearInterval(interval);
  }, [fetchServerData]);

  const handleSelectServer = useCallback((id: number | null) => {
    setState(prev => ({ ...prev, selectedServer: id }));
  }, []);

  // 加载状态
  if (state.loading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <div className="flex justify-center items-center py-12">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">正在获取服务器信息...</p>
          </div>
        </div>
      </div>
    );
  }

  // 错误状态
  if (state.error) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <div className="flex justify-center items-center py-12">
          <div className="text-center">
            <div className="text-red-500 mb-4">
              <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-2">获取服务器信息失败</p>
            <p className="text-sm text-gray-500 dark:text-gray-500">{state.error}</p>
            <button
              onClick={fetchServerData}
              className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors"
            >
              重试
            </button>
          </div>
        </div>
      </div>
    );
  }

  const onlineServerCount = state.servers.filter(s => s.status === 'online').length;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 card-transition">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">实时服务器状态</h2>
        <div className="text-xs text-gray-500 dark:text-gray-400">
          更新时间: {lastUpdate.toLocaleTimeString('zh-CN')}
        </div>
      </div>

      {/* 集群统计信息 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <StatsCard label="集群在线玩家" value={state.totalPlayers} color="green" />
        <StatsCard label="集群最大人数" value={state.totalMaxPlayers} color="blue" />
        <StatsCard label="平均TPS" value={state.avgTps.toFixed(1)} color="purple" />
        <StatsCard label="在线服务器" value={`${onlineServerCount}/${state.servers.length}`} color="orange" />
      </div>

      {/* 服务器列表 */}
      <ServerStatus
        servers={state.servers}
        selectedServer={state.selectedServer}
        onSelectServer={handleSelectServer}
      />

      {/* 玩家在线图表 */}
      <PlayerChart period={chartPeriod} onPeriodChange={setChartPeriod} />
    </div>
  );
}

export type { Server };
