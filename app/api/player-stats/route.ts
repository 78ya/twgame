import { NextResponse } from 'next/server';
import { api } from '@/lib/api';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const period = (searchParams.get('period') as '24h' | '7d') || '24h';
    const result = await api.getPlayerStats(period);
    return NextResponse.json(result);
  } catch (error) {
    console.error('获取玩家统计数据失败:', error);
    return NextResponse.json(
      { success: false, error: '获取玩家统计数据失败' },
      { status: 500 }
    );
  }
}
