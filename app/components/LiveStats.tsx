'use client';

import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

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
    servers: Array<{
      id: number;
      name: string;
      interface: string;
      port: number;
      status: 'online' | 'offline' | 'maintenance';
      playerCount: number;
      maxPlayers: number;
      tps: number;
      uptime: string;
    }>;
  };
  timestamp: string;
  error?: string;
}

// 玩家统计图表数据类型
interface PlayerStatsData {
  success: boolean;
  data?: Array<{
    time: string;
    players: number;
    timestamp: number;
  }>;
  period: string;
  generatedAt: string;
  error?: string;
}

// 组件内部使用的状态类型
interface LiveStatsState {
  totalPlayers: number;
  totalMaxPlayers: number;
  avgTps: number;
  allPlayers: string[];
  servers: Array<{
    id: number;
    name: string;
    interface: string;
    port: number;
    status: 'online' | 'offline' | 'maintenance';
    playerCount: number;
    maxPlayers: number;
    tps: number;
    uptime: string;
  }>;
  loading: boolean;
  error: string | null;
  selectedServer: number | null; // 选中的服务器ID
}

// 玩家统计图表状态类型
interface PlayerChartState {
  chartData: Array<{
    time: string;
    players: number;
    timestamp: number;
  }>;
  chartLoading: boolean;
  chartError: string | null;
  chartPeriod: '24h' | '7d';
}

export default function LiveStats() {
  const [state, setState] = useState<LiveStatsState>({
    totalPlayers: 0,
    totalMaxPlayers: 0,
    avgTps: 0,
    allPlayers: [],
    servers: [],
    loading: true,
    error: null,
    selectedServer: null
  });

  const [chartState, setChartState] = useState<PlayerChartState>({
    chartData: [],
    chartLoading: true,
    chartError: null,
    chartPeriod: '24h'
  });

  const [lastUpdate, setLastUpdate] = useState(new Date());

  // 获取服务器数据的函数
  const fetchServerData = async () => {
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
          allPlayers: serverData.allPlayers,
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
  };

  // 获取玩家统计图表数据的函数
  const fetchPlayerStats = async (period: '24h' | '7d' = '24h') => {
    try {
      setChartState(prev => ({ ...prev, chartLoading: true, chartError: null }));
      const response = await fetch(`/api/player-stats?period=${period}`);
      const data: PlayerStatsData = await response.json();

      if (data.success && data.data) {
        const chartData = data.data;
        setChartState(prev => ({
          ...prev,
          chartData,
          chartLoading: false,
          chartError: null,
          chartPeriod: period
        }));
      } else {
        setChartState(prev => ({
          ...prev,
          chartLoading: false,
          chartError: data.error || '获取图表数据失败'
        }));
      }
    } catch (error) {
      console.error('获取玩家统计数据失败:', error);
      setChartState(prev => ({
        ...prev,
        chartLoading: false,
        chartError: '网络错误，请稍后重试'
      }));
    }
  };

  // 组件挂载时获取数据，并设置定时更新
  useEffect(() => {
    fetchServerData(); // 立即获取服务器数据
    fetchPlayerStats(); // 立即获取图表数据

    const interval = setInterval(() => {
      fetchServerData(); // 每30秒更新服务器数据
      fetchPlayerStats(chartState.chartPeriod); // 更新图表数据
    }, 30000);

    return () => clearInterval(interval);
  }, [chartState.chartPeriod]);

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
        <div className="text-center">
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">{state.totalPlayers}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">集群在线玩家</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{state.totalMaxPlayers}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">集群最大人数</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">{state.avgTps.toFixed(1)}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">平均TPS</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">{state.servers.filter(s => s.status === 'online').length}/{state.servers.length}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">在线服务器</div>
        </div>
      </div>

      {/* 服务器列表 - 水平排列 */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">服务器列表</h3>
        <div className="flex flex-wrap gap-3">
          {state.servers.map((server) => (
            <button
              key={server.id}
              onClick={() => setState(prev => ({ ...prev, selectedServer: prev.selectedServer === server.id ? null : server.id }))}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                state.selectedServer === server.id
                  ? 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200'
                  : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-900 dark:text-gray-100'
              }`}
            >
              <div className={`w-2 h-2 rounded-full ${
                server.status === 'online' ? 'bg-green-500' :
                server.status === 'maintenance' ? 'bg-yellow-500' : 'bg-red-500'
              }`}></div>
              <span className="font-medium">{server.name}</span>
              {state.selectedServer === server.id && (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                </svg>
              )}
            </button>
          ))}
        </div>

        {/* 服务器详细信息 */}
        {state.selectedServer && (
          <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800 transition-colors">
            {(() => {
              const server = state.servers.find(s => s.id === state.selectedServer);
              if (!server) return null;

              return (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100 transition-colors">{server.name}</h4>
                    <div className={`flex items-center space-x-2 transition-colors ${
                      server.status === 'online' ? 'text-green-600 dark:text-green-400' :
                      server.status === 'maintenance' ? 'text-yellow-600 dark:text-yellow-400' :
                      'text-red-600 dark:text-red-400'
                    }`}>
                      <div className={`w-3 h-3 rounded-full transition-colors ${
                        server.status === 'online' ? 'bg-green-500' :
                        server.status === 'maintenance' ? 'bg-yellow-500' : 'bg-red-500'
                      }`}></div>
                      <span className="text-sm font-medium capitalize">{server.status}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600 dark:text-gray-400 transition-colors">地址:</span>
                      <div className="font-mono text-gray-900 dark:text-gray-100 transition-colors">{server.interface}:{server.port}</div>
                    </div>
                    <div>
                      <span className="text-gray-600 dark:text-gray-400 transition-colors">在线玩家:</span>
                      <div className="font-semibold text-gray-900 dark:text-gray-100 transition-colors">{server.playerCount}/{server.maxPlayers}</div>
                    </div>
                    <div>
                      <span className="text-gray-600 dark:text-gray-400 transition-colors">TPS:</span>
                      <div className="font-semibold text-gray-900 dark:text-gray-100 transition-colors">{server.tps.toFixed(1)}</div>
                    </div>
                    <div>
                      <span className="text-gray-600 dark:text-gray-400 transition-colors">运行时间:</span>
                      <div className="font-semibold text-gray-900 dark:text-gray-100 transition-colors">{server.uptime}</div>
                    </div>
                  </div>

                  <button
                    onClick={() => setState(prev => ({ ...prev, selectedServer: null }))}
                    className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-200 transition-colors"
                  >
                    收起详情
                  </button>
                </div>
              );
            })()}
          </div>
        )}
      </div>

      {/* 玩家在线图表 */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">玩家在线统计</h3>
          <div className="flex space-x-2">
            <button
              onClick={() => fetchPlayerStats('24h')}
              className={`px-3 py-1 text-sm rounded-md transition-colors ${
                chartState.chartPeriod === '24h'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              24小时
            </button>
            <button
              onClick={() => fetchPlayerStats('7d')}
              className={`px-3 py-1 text-sm rounded-md transition-colors ${
                chartState.chartPeriod === '7d'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              7天
            </button>
          </div>
        </div>

        {/* 图表容器 */}
        <div className="bg-white dark:bg-gray-800 rounded-lg px-2 py-3">
          {chartState.chartLoading ? (
            <div className="flex justify-center items-center h-64">
              <div className="text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
                <p className="text-gray-600 dark:text-gray-400 text-sm">加载图表数据...</p>
              </div>
            </div>
          ) : chartState.chartError ? (
            <div className="flex justify-center items-center h-64">
              <div className="text-center">
                <p className="text-red-600 dark:text-red-400 mb-2">{chartState.chartError}</p>
                <button
                  onClick={() => fetchPlayerStats(chartState.chartPeriod)}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors"
                >
                  重试
                </button>
              </div>
            </div>
          ) : (
            <div className="h-64 -ml-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartState.chartData} margin={{ top: 5, right: 5, left: -10, bottom: 5 }}>
                  <defs>
                    <linearGradient id="playerGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0.1}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
                  <XAxis
                    dataKey="time"
                    stroke="#6B7280"
                    fontSize={12}
                    tick={{ fill: '#6B7280' }}
                  />
                  <YAxis
                    stroke="#6B7280"
                    fontSize={12}
                    tick={{ fill: '#6B7280' }}
                    width={40}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1F2937',
                      border: '1px solid #374151',
                      borderRadius: '6px',
                      color: '#F9FAFB'
                    }}
                    labelStyle={{ color: '#F9FAFB' }}
                    formatter={(value: number) => [`${value} 人`, '在线玩家']}
                    labelFormatter={(label) => `时间: ${label}`}
                  />
                  <Area
                    type="monotone"
                    dataKey="players"
                    stroke="#10B981"
                    strokeWidth={2}
                    fill="url(#playerGradient)"
                    dot={{ fill: '#10B981', strokeWidth: 2, r: 4 }}
                    activeDot={{ r: 6, stroke: '#10B981', strokeWidth: 2, fill: '#ECFDF5' }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* 图表统计信息 */}
        {!chartState.chartLoading && !chartState.chartError && chartState.chartData.length > 0 && (
          <div className="mt-2 grid grid-cols-3 gap-4 text-sm">
            <div className="text-center">
              <div className="text-lg font-semibold text-green-600 dark:text-green-400">
                {Math.max(...chartState.chartData.map(d => d.players))}
              </div>
              <div className="text-gray-600 dark:text-gray-400">峰值在线</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-blue-600 dark:text-blue-400">
                {(chartState.chartData.reduce((sum, d) => sum + d.players, 0) / chartState.chartData.length).toFixed(1)}
              </div>
              <div className="text-gray-600 dark:text-gray-400">平均在线</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-purple-600 dark:text-purple-400">
                {Math.min(...chartState.chartData.map(d => d.players))}
              </div>
              <div className="text-gray-600 dark:text-gray-400">最低在线</div>
            </div>
          </div>
        )}
      </div>


    </div>
  );
}
