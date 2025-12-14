// 玩家在线统计数据类型
interface PlayerStat {
  time: string;
  players: number;
  timestamp: number;
}

// 生成过去24小时的随机在线玩家数据
function generatePlayerStats(): PlayerStat[] {
  const stats: PlayerStat[] = [];
  const now = new Date();

  // 生成过去24小时的数据，每小时一个数据点
  for (let i = 23; i >= 0; i--) {
    const date = new Date(now.getTime() - i * 60 * 60 * 1000);

    // 根据时间段模拟不同的在线人数
    // 白天（8:00-22:00）在线人数更多
    const hour = date.getHours();
    let basePlayers: number;

    if (hour >= 8 && hour <= 22) {
      // 白天高峰期
      basePlayers = Math.floor(Math.random() * 40) + 30; // 30-70人
    } else {
      // 夜晚低峰期
      basePlayers = Math.floor(Math.random() * 15) + 5; // 5-20人
    }

    // 添加一些随机波动
    const fluctuation = Math.floor(Math.random() * 11) - 5; // -5到+5的随机数
    const finalPlayers = Math.max(0, basePlayers + fluctuation);

    stats.push({
      time: date.toLocaleTimeString('zh-CN', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }),
      players: finalPlayers,
      timestamp: date.getTime()
    });
  }

  return stats;
}

// 生成最近7天的每日峰值数据
function generateWeeklyStats(): PlayerStat[] {
  const stats: PlayerStat[] = [];
  const now = new Date();

  for (let i = 6; i >= 0; i--) {
    const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);

    // 每周的峰值数据略有不同
    const basePeak = 60 + Math.floor(Math.random() * 30); // 60-90人
    const fluctuation = Math.floor(Math.random() * 11) - 5;
    const peakPlayers = Math.max(0, basePeak + fluctuation);

    stats.push({
      time: date.toLocaleDateString('zh-CN', {
        month: '2-digit',
        day: '2-digit'
      }),
      players: peakPlayers,
      timestamp: date.getTime()
    });
  }

  return stats;
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const period = searchParams.get('period') || '24h'; // 24h 或 7d

    let data: PlayerStat[];

    if (period === '7d') {
      data = generateWeeklyStats();
    } else {
      data = generatePlayerStats();
    }

    return Response.json({
      success: true,
      data,
      period,
      generatedAt: new Date().toISOString()
    });
  } catch (error) {
    console.error('获取玩家统计数据失败:', error);
    return Response.json({
      success: false,
      error: '获取玩家统计数据失败'
    }, { status: 500 });
  }
}
