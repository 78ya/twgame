'use client';

import { cn } from '@/lib/utils/cn';

export interface Server {
  id: number;
  name: string;
  interface: string;
  port: number;
  status: 'online' | 'offline' | 'maintenance';
  playerCount: number;
  maxPlayers: number;
  tps: number;
  uptime: string;
}

interface ServerStatusProps {
  servers: Server[];
  selectedServer: number | null;
  onSelectServer: (id: number | null) => void;
}

export function ServerStatus({ servers, selectedServer, onSelectServer }: ServerStatusProps) {
  const server = servers.find(s => s.id === selectedServer);

  return (
    <div className="mb-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">服务器列表</h3>

      {/* 服务器按钮列表 */}
      <div className="flex flex-wrap gap-3">
        {servers.map((srv) => (
          <button
            key={srv.id}
            onClick={() => onSelectServer(selectedServer === srv.id ? null : srv.id)}
            className={cn(
              "flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors",
              selectedServer === srv.id
                ? 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200'
                : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-900 dark:text-gray-100'
            )}
          >
            <div className={cn(
              "w-2 h-2 rounded-full",
              srv.status === 'online' ? 'bg-green-500' :
              srv.status === 'maintenance' ? 'bg-yellow-500' : 'bg-red-500'
            )} />
            <span className="font-medium">{srv.name}</span>
            {selectedServer === srv.id && (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
              </svg>
            )}
          </button>
        ))}
      </div>

      {/* 服务器详细信息 */}
      {server && (
        <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800 transition-colors">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100 transition-colors">
                {server.name}
              </h4>
              <div className={cn(
                "flex items-center space-x-2 transition-colors",
                server.status === 'online' ? 'text-green-600 dark:text-green-400' :
                server.status === 'maintenance' ? 'text-yellow-600 dark:text-yellow-400' :
                'text-red-600 dark:text-red-400'
              )}>
                <div className={cn(
                  "w-3 h-3 rounded-full transition-colors",
                  server.status === 'online' ? 'bg-green-500' :
                  server.status === 'maintenance' ? 'bg-yellow-500' : 'bg-red-500'
                )} />
                <span className="text-sm font-medium capitalize">{server.status}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <span className="text-gray-600 dark:text-gray-400 transition-colors">地址:</span>
                <div className="font-mono text-gray-900 dark:text-gray-100 transition-colors">
                  {server.interface}:{server.port}
                </div>
              </div>
              <div>
                <span className="text-gray-600 dark:text-gray-400 transition-colors">在线玩家:</span>
                <div className="font-semibold text-gray-900 dark:text-gray-100 transition-colors">
                  {server.playerCount}/{server.maxPlayers}
                </div>
              </div>
              <div>
                <span className="text-gray-600 dark:text-gray-400 transition-colors">TPS:</span>
                <div className="font-semibold text-gray-900 dark:text-gray-100 transition-colors">
                  {server.tps.toFixed(1)}
                </div>
              </div>
              <div>
                <span className="text-gray-600 dark:text-gray-400 transition-colors">运行时间:</span>
                <div className="font-semibold text-gray-900 dark:text-gray-100 transition-colors">
                  {server.uptime}
                </div>
              </div>
            </div>

            <button
              onClick={() => onSelectServer(null)}
              className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-200 transition-colors"
            >
              收起详情
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
