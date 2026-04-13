import { NextResponse } from 'next/server';
import { api } from '@/lib/api';

export async function GET() {
  try {
    const result = await api.getNavigation();
    return NextResponse.json(result);
  } catch (error) {
    console.error('获取导航菜单失败:', error);
    return NextResponse.json(
      { success: false, error: '获取导航菜单失败' },
      { status: 500 }
    );
  }
}
