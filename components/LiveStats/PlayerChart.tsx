'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

export interface PlayerStatsDataPoint {
  time: string;
  players: number;
  timestamp: number;
}

interface PlayerChartProps {
  period: '24h' | '7d';
  onPeriodChange: (period: '24h' | '7d') => void;
}

export function PlayerChart({ period, onPeriodChange }: PlayerChartProps) {
  const [chartData, setChartData] = useState<PlayerStatsDataPoint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPlayerStats = useCallback(async (p: '24h' | '7d') => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`/api/player-stats?period=${p}`);
      const data = await response.json();

      if (data.success && data.data) {
        setChartData(data.data);
      } else {
        setError(data.error || '获取图表数据失败');
      }
    } catch (err) {
      console.error('获取玩家统计数据失败:', err);
      setError('网络错误，请稍后重试');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPlayerStats(period);
  }, [period, fetchPlayerStats]);

  const peak = chartData.length > 0 ? Math.max(...chartData.map(d => d.players)) : 0;
  const avg = chartData.length > 0
    ? (chartData.reduce((sum, d) => sum + d.players, 0) / chartData.length).toFixed(1)
    : '0.0';
  const min = chartData.length > 0 ? Math.min(...chartData.map(d => d.players)) : 0;

  return (
    <div className="mb-6">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">玩家在线统计</h3>
        <div className="flex space-x-2">
          <button
            onClick={() => onPeriodChange('24h')}
            className={`px-3 py-1 text-sm rounded-md transition-colors ${
              period === '24h'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
            }`}
          >
            24小时
          </button>
          <button
            onClick={() => onPeriodChange('7d')}
            className={`px-3 py-1 text-sm rounded-md transition-colors ${
              period === '7d'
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
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
              <p className="text-gray-600 dark:text-gray-400 text-sm">加载图表数据...</p>
            </div>
          </div>
        ) : error ? (
          <div className="flex justify-center items-center h-64">
            <div className="text-center">
              <p className="text-red-600 dark:text-red-400 mb-2">{error}</p>
              <button
                onClick={() => fetchPlayerStats(period)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors"
              >
                重试
              </button>
            </div>
          </div>
        ) : (
          <div className="h-64 -ml-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 5, right: 5, left: -10, bottom: 5 }}>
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
      {!loading && !error && chartData.length > 0 && (
        <div className="mt-2 grid grid-cols-3 gap-4 text-sm">
          <div className="text-center">
            <div className="text-lg font-semibold text-green-600 dark:text-green-400">{peak}</div>
            <div className="text-gray-600 dark:text-gray-400">峰值在线</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-blue-600 dark:text-blue-400">{avg}</div>
            <div className="text-gray-600 dark:text-gray-400">平均在线</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-purple-600 dark:text-purple-400">{min}</div>
            <div className="text-gray-600 dark:text-gray-400">最低在线</div>
          </div>
        </div>
      )}
    </div>
  );
}
