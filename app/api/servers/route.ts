import { NextResponse } from 'next/server';
import { api } from '@/lib/api';

export async function GET() {
  try {
    const result = await api.getServers();

    if (!result.success || !result.data) {
      return NextResponse.json({ success: false, error: '获取服务器信息失败' }, { status: 500 });
    }

    // 转换数据格式，适配前端 LiveStats 组件
    const servers = result.data.map((s) => {
      const stats = s.latestStats;
      // 计算运行时间
      let uptime = '-';
      if (stats?.recordedAt) {
        const diff = Date.now() - new Date(stats.recordedAt).getTime();
        const hours = Math.floor(diff / 3600000);
        const days = Math.floor(hours / 24);
        uptime = days > 0 ? `${days}天 ${hours % 24}小时` : `${hours}小时`;
      }

      return {
        id: parseInt(s.id, 10) || 0,
        name: s.name,
        interface: s.serverInterface,
        port: s.port,
        status: s.isActive && stats ? 'online' : 'offline',
        playerCount: stats?.playerCount ?? 0,
        maxPlayers: s.maxPlayers,
        tps: stats?.tps ?? 0,
        uptime,
      };
    });

    const onlineServers = servers.filter((s) => s.status === 'online');

    return NextResponse.json({
      success: true,
      data: {
        totalServers: servers.length,
        onlineServers: onlineServers.length,
        totalPlayers: onlineServers.reduce((sum, s) => sum + s.playerCount, 0),
        totalMaxPlayers: onlineServers.reduce((sum, s) => sum + s.maxPlayers, 0),
        avgTps: onlineServers.length > 0
          ? onlineServers.reduce((sum, s) => sum + s.tps, 0) / onlineServers.length
          : 0,
        allPlayers: [],
        servers,
      },
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('获取服务器信息失败:', error);
    return NextResponse.json(
      { success: false, error: '获取服务器信息失败' },
      { status: 500 }
    );
  }
}
