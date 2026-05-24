'use client';

import { useState, useCallback } from 'react';
import { cn } from '@/lib/utils/cn';
import Button from '@/components/ui/Button';

const SERVER_ADDRESS = 'play.twilightcraft.net';
const SERVER_PORT = '25565';
const MC_VERSIONS = '1.20.1 - 1.20.4';

interface QuickJoinProps {
  className?: string;
}

export function QuickJoin({ className }: QuickJoinProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(SERVER_ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement('textarea');
      textarea.value = SERVER_ADDRESS;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, []);

  return (
    <section className={cn('space-y-6', className)}>
      {/* 服务器信息卡片 */}
      <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-5 space-y-3">
        <InfoRow label="服务器地址" value={SERVER_ADDRESS} copyable />
        <InfoRow label="端口" value={SERVER_PORT} />
        <InfoRow label="版本" value={MC_VERSIONS} highlight />
      </div>

      {/* 复制按钮 */}
      <Button
        variant="primary"
        size="lg"
        className="w-full"
        onClick={handleCopy}
      >
        {copied ? '已复制!' : '复制服务器地址'}
      </Button>

      {/* 下载按钮 */}
      <div className="space-y-3">
        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
          下载 Minecraft 客户端
        </p>
        <div className="grid grid-cols-1 gap-3">
          <Button variant="secondary" size="md" className="w-full">
            <span className="mr-2">下载整合包</span>
          </Button>
          <Button variant="secondary" size="md" className="w-full">
            <span className="mr-2">查看新手指南</span>
          </Button>
        </div>
      </div>

      {/* 提示信息 */}
      <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border-l-4 border-yellow-400">
        <p className="text-sm text-yellow-800 dark:text-yellow-200">
          <strong>新玩家提示：</strong> 加入服务器前请查看
          <a href="/guide" className="underline hover:text-yellow-600 dark:hover:text-yellow-400 ml-1">
            新手指南
          </a>
          ，了解服务器规则和玩法。
        </p>
      </div>
    </section>
  );
}

interface InfoRowProps {
  label: string;
  value: string;
  copyable?: boolean;
  highlight?: boolean;
}

function InfoRow({ label, value, copyable, highlight }: InfoRowProps) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-gray-600 dark:text-gray-400">{label}</span>
      {copyable ? (
        <code className="bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded text-sm font-mono">
          {value}
        </code>
      ) : highlight ? (
        <span className="text-purple-600 dark:text-purple-400 font-semibold">
          {value}
        </span>
      ) : (
        <code className="bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded text-sm">
          {value}
        </code>
      )}
    </div>
  );
}
