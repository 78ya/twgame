/**
 * 格式化运行时间字符串
 * @param seconds - 运行秒数
 * @returns 格式化后的运行时间字符串 (如 "2天 3小时 15分")
 */
export function formatUptime(seconds: number): string {
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);

  const parts: string[] = [];

  if (days > 0) {
    parts.push(`${days}天`);
  }
  if (hours > 0) {
    parts.push(`${hours}小时`);
  }
  if (minutes > 0) {
    parts.push(`${minutes}分`);
  }

  return parts.length > 0 ? parts.join(' ') : '0分';
}

/**
 * 格式化数字，添加千分位分隔符
 * @param num - 要格式化的数字
 * @returns 格式化后的数字字符串
 */
export function formatNumber(num: number): string {
  return num.toLocaleString('zh-CN');
}

/**
 * 格式化 TPS (每秒刻数)
 * @param tps - TPS 值 (通常 0-20)
 * @returns 保留两位小数的 TPS 字符串
 */
export function formatTps(tps: number): string {
  return tps.toFixed(2);
}

/**
 * 格式化内存使用量
 * @param usedBytes - 已使用字节数
 * @param totalBytes - 总字节数
 * @returns 格式化的内存字符串 (如 "2.5GB / 8GB")
 */
export function formatMemory(usedBytes: number, totalBytes: number): string {
  const formatBytes = (bytes: number): string => {
    const gb = bytes / (1024 * 1024 * 1024);
    return `${gb.toFixed(1)}GB`;
  };

  return `${formatBytes(usedBytes)} / ${formatBytes(totalBytes)}`;
}

/**
 * 格式化百分比
 * @param value - 数值 (0-1)
 * @returns 百分比字符串 (如 "75.5%")
 */
export function formatPercent(value: number): string {
  return `${(value * 100).toFixed(1)}%`;
}
