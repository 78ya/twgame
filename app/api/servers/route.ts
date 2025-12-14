// 模拟数据库服务器信息类型
interface ServerInfo {
  id: number;
  name: string;
  interface: string; // 服务器地址/IP
  port: number;
  status: 'online' | 'offline' | 'maintenance';
  playerCount: number;
  maxPlayers: number;
  tps: number;
  uptime: string;
}

// 模拟数据库查询
function getServersFromDatabase(): ServerInfo[] {
  // 这里应该是真实的数据库查询
  // 例如: const servers = await db.query('SELECT * FROM servers');
  return [
    {
      id: 1,
      name: '主服务器',
      interface: 'play.twilightcraft.net',
      port: 25565,
      status: 'online',
      playerCount: 42,
      maxPlayers: 100,
      tps: 19.8,
      uptime: '7天 14小时'
    },
    {
      id: 2,
      name: '生存服务器',
      interface: 'survival.twilightcraft.net',
      port: 25566,
      status: 'online',
      playerCount: 28,
      maxPlayers: 80,
      tps: 20.0,
      uptime: '5天 8小时'
    },
    {
      id: 3,
      name: '创造服务器',
      interface: 'creative.twilightcraft.net',
      port: 25567,
      status: 'maintenance',
      playerCount: 0,
      maxPlayers: 50,
      tps: 0,
      uptime: '2天 12小时'
    }
  ];
}

// 聚合所有服务器的统计信息
function aggregateServerStats(servers: ServerInfo[]) {
  const onlineServers = servers.filter(s => s.status === 'online');
  const totalPlayers = onlineServers.reduce((sum, s) => sum + s.playerCount, 0);
  const totalMaxPlayers = onlineServers.reduce((sum, s) => sum + s.maxPlayers, 0);
  const avgTps = onlineServers.length > 0
    ? onlineServers.reduce((sum, s) => sum + s.tps, 0) / onlineServers.length
    : 0;

  // 计算所有玩家的列表（模拟）
  const allPlayers = onlineServers.flatMap(server =>
    Array.from({ length: Math.min(server.playerCount, 10) }, (_, i) =>
      `${server.name}_Player${i + 1}`
    )
  );

  return {
    totalServers: servers.length,
    onlineServers: onlineServers.length,
    totalPlayers,
    totalMaxPlayers,
    avgTps,
    allPlayers,
    servers: servers.map(s => ({
      id: s.id,
      name: s.name,
      interface: s.interface,
      port: s.port,
      status: s.status,
      playerCount: s.playerCount,
      maxPlayers: s.maxPlayers,
      tps: s.tps,
      uptime: s.uptime
    }))
  };
}

export async function GET() {
  try {
    const servers = getServersFromDatabase();
    const aggregatedStats = aggregateServerStats(servers);

    return Response.json({
      success: true,
      data: aggregatedStats,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('获取服务器信息失败:', error);
    return Response.json({
      success: false,
      error: '获取服务器信息失败'
    }, { status: 500 });
  }
}
