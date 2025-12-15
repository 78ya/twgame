import { NextResponse } from 'next/server';

// 导航菜单数据类型
export interface NavigationItem {
  id: number;
  name: string;
  url: string;
  order: number;
  isActive: boolean;
}

// 模拟数据库 - 导航菜单数据
const navigationData: NavigationItem[] = [
  {
    id: 1,
    name: "首页",
    url: "/",
    order: 1,
    isActive: true
  },
  {
    id: 2,
    name: "新手指南",
    url: "/guide",
    order: 2,
    isActive: true
  },
  {
    id: 3,
    name: "服务器特色",
    url: "/features",
    order: 3,
    isActive: true
  },
  {
    id: 4,
    name: "法务与隐私",
    url: "/legal",
    order: 4,
    isActive: true
  }
];

// GET 请求 - 获取导航菜单
export async function GET() {
  try {
    // 这里应该是真实的数据库查询
    // 例如: const navigationItems = await db.query('SELECT * FROM navigation_menu WHERE isActive = true ORDER BY order ASC');
    
    // 过滤出活跃的菜单项并按顺序排序
    const activeNavigation = navigationData
      .filter(item => item.isActive)
      .sort((a, b) => a.order - b.order);

    return NextResponse.json({
      success: true,
      data: activeNavigation
    });
  } catch (error) {
    console.error('获取导航菜单失败:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: '获取导航菜单失败' 
      },
      { status: 500 }
    );
  }
}

// POST 请求 - 添加新的导航菜单项
export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // 验证必需字段
    if (!body.name || !body.url) {
      return NextResponse.json(
        { success: false, error: '名称和URL是必需的' },
        { status: 400 }
      );
    }

    // 生成新的ID
    const newId = Math.max(...navigationData.map(item => item.id), 0) + 1;
    
    // 创建新的导航项
    const newItem: NavigationItem = {
      id: newId,
      name: body.name,
      url: body.url,
      order: body.order || navigationData.length + 1,
      isActive: body.isActive !== false // 默认为true
    };

    // 这里应该是真实的数据库插入操作
    // 例如: await db.insert(navigationMenu).values(newItem);
    navigationData.push(newItem);

    return NextResponse.json({
      success: true,
      data: newItem,
      message: '导航菜单项添加成功'
    });
  } catch (error) {
    console.error('添加导航菜单项失败:', error);
    return NextResponse.json(
      { success: false, error: '添加导航菜单项失败' },
      { status: 500 }
    );
  }
}

// PUT 请求 - 更新导航菜单项
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    
    // 验证必需字段
    if (!body.id || !body.name || !body.url) {
      return NextResponse.json(
        { success: false, error: 'ID、名称和URL是必需的' },
        { status: 400 }
      );
    }

    // 查找要更新的项
    const index = navigationData.findIndex(item => item.id === body.id);
    if (index === -1) {
      return NextResponse.json(
        { success: false, error: '导航项不存在' },
        { status: 404 }
      );
    }

    // 更新项
    navigationData[index] = {
      ...navigationData[index],
      name: body.name,
      url: body.url,
      order: body.order,
      isActive: body.isActive
    };

    return NextResponse.json({
      success: true,
      data: navigationData[index],
      message: '导航菜单项更新成功'
    });
  } catch (error) {
    console.error('更新导航菜单项失败:', error);
    return NextResponse.json(
      { success: false, error: '更新导航菜单项失败' },
      { status: 500 }
    );
  }
}

// DELETE 请求 - 删除导航菜单项
export async function DELETE(request: Request) {
  try {
    const url = new URL(request.url);
    const id = parseInt(url.searchParams.get('id') || '0');
    
    if (!id) {
      return NextResponse.json(
        { success: false, error: 'ID是必需的' },
        { status: 400 }
      );
    }

    // 查找要删除的项
    const index = navigationData.findIndex(item => item.id === id);
    if (index === -1) {
      return NextResponse.json(
        { success: false, error: '导航项不存在' },
        { status: 404 }
      );
    }

    // 删除项
    const deletedItem = navigationData.splice(index, 1)[0];

    return NextResponse.json({
      success: true,
      data: deletedItem,
      message: '导航菜单项删除成功'
    });
  } catch (error) {
    console.error('删除导航菜单项失败:', error);
    return NextResponse.json(
      { success: false, error: '删除导航菜单项失败' },
      { status: 500 }
    );
  }
}