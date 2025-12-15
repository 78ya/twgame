'use client';

import { useState, useEffect } from 'react';

interface NavigationItem {
  id: number;
  name: string;
  url: string;
  order: number;
  isActive: boolean;
}

export default function NavigationAdmin() {
  const [navigationItems, setNavigationItems] = useState<NavigationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingItem, setEditingItem] = useState<NavigationItem | null>(null);
  const [newItem, setNewItem] = useState<Partial<NavigationItem>>({
    name: '',
    url: '',
    order: 0,
    isActive: true
  });

  // 获取导航数据
  const fetchNavigationData = async () => {
    try {
      const response = await fetch('/api/navigation');
      const result = await response.json();
      
      if (result.success) {
        setNavigationItems(result.data);
      }
    } catch (error) {
      console.error('获取导航数据失败:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNavigationData();
  }, []);

  // 添加新导航项
  const handleAddItem = async () => {
    if (!newItem.name || !newItem.url) {
      alert('请填写名称和URL');
      return;
    }

    try {
      const response = await fetch('/api/navigation', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newItem),
      });

      const result = await response.json();
      
      if (result.success) {
        setNewItem({ name: '', url: '', order: 0, isActive: true });
        fetchNavigationData(); // 刷新数据
        alert('添加成功！');
      } else {
        alert('添加失败: ' + result.error);
      }
    } catch (error) {
      console.error('添加导航项失败:', error);
      alert('添加失败');
    }
  };

  // 更新导航项
  const handleUpdateItem = async () => {
    if (!editingItem) return;

    try {
      const response = await fetch('/api/navigation', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(editingItem),
      });

      const result = await response.json();
      
      if (result.success) {
        setEditingItem(null);
        fetchNavigationData(); // 刷新数据
        alert('更新成功！');
      } else {
        alert('更新失败: ' + result.error);
      }
    } catch (error) {
      console.error('更新导航项失败:', error);
      alert('更新失败');
    }
  };

  // 删除导航项
  const handleDeleteItem = async (id: number) => {
    if (!confirm('确定要删除这个导航项吗？')) return;

    try {
      const response = await fetch(`/api/navigation?id=${id}`, {
        method: 'DELETE',
      });

      const result = await response.json();
      
      if (result.success) {
        fetchNavigationData(); // 刷新数据
        alert('删除成功！');
      } else {
        alert('删除失败: ' + result.error);
      }
    } catch (error) {
      console.error('删除导航项失败:', error);
      alert('删除失败');
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto py-8 px-4">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">加载中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-8">
        导航菜单管理
      </h1>

      {/* 添加新导航项 */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
          添加新导航项
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              名称
            </label>
            <input
              type="text"
              value={newItem.name || ''}
              onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-gray-100"
              placeholder="例如：首页"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              URL
            </label>
            <input
              type="text"
              value={newItem.url || ''}
              onChange={(e) => setNewItem({ ...newItem, url: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-gray-100"
              placeholder="例如：/home"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              排序
            </label>
            <input
              type="number"
              value={newItem.order || 0}
              onChange={(e) => setNewItem({ ...newItem, order: parseInt(e.target.value) || 0 })}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-gray-100"
              placeholder="排序数字"
              title="排序"
            />
          </div>
          <div className="flex items-center">
            <input
              type="checkbox"
              checked={newItem.isActive !== false}
              onChange={(e) => setNewItem({ ...newItem, isActive: e.target.checked })}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              title="新导航项激活状态"
              aria-label="激活状态"
            />
            <label className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
              是否激活
            </label>
          </div>
        </div>
        <button
          onClick={handleAddItem}
          className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium transition-colors"
        >
          添加导航项
        </button>
      </div>

      {/* 导航项列表 */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 p-6 border-b border-gray-200 dark:border-gray-700">
          当前导航菜单
        </h2>
        
        {navigationItems.length === 0 ? (
          <div className="p-6 text-center text-gray-500 dark:text-gray-400">
            暂无导航菜单项
          </div>
        ) : (
          <div className="divide-y divide-gray-200 dark:divide-gray-700">
            {navigationItems.map((item) => (
              <div key={item.id} className="p-6 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-4">
                      <span className="text-sm text-gray-500 dark:text-gray-400 w-8">
                        {item.order}
                      </span>
                      <div>
                        <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">
                          {item.name}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {item.url}
                        </p>
                      </div>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        item.isActive 
                          ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
                          : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                      }`}>
                        {item.isActive ? '激活' : '禁用'}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setEditingItem(item)}
                      className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 px-3 py-1 rounded text-sm font-medium"
                    >
                      编辑
                    </button>
                    <button
                      onClick={() => handleDeleteItem(item.id)}
                      className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 px-3 py-1 rounded text-sm font-medium"
                    >
                      删除
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 编辑模态框 */}
      {editingItem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              编辑导航项
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  名称
                </label>
                <input
                  type="text"
                  value={editingItem.name}
                  onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-gray-100"
                  placeholder="输入导航项名称"
                  title="导航项名称"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  URL
                </label>
                <input
                  type="text"
                  value={editingItem.url}
                  onChange={(e) => setEditingItem({ ...editingItem, url: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-gray-100"
                  placeholder="输入URL路径"
                  title="导航项URL"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  排序
                </label>
                <input
                  type="number"
                  value={editingItem.order}
                  onChange={(e) => setEditingItem({ ...editingItem, order: parseInt(e.target.value) || 0 })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-gray-100"
                  placeholder="输入排序数字"
                  title="导航项排序顺序"
                />
              </div>
              <div className="flex items-center">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mr-3">
                  激活状态
                </label>
                <input
                  type="checkbox"
                  checked={editingItem.isActive}
                  onChange={(e) => setEditingItem({ ...editingItem, isActive: e.target.checked })}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  title="导航项激活状态"
                  aria-label="激活状态"
                />
              </div>
            </div>
            <div className="mt-6 flex justify-end space-x-3">
              <button
                onClick={() => setEditingItem(null)}
                className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 rounded-md border border-gray-300 dark:border-gray-600"
              >
                取消
              </button>
              <button
                onClick={handleUpdateItem}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-medium"
              >
                保存
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}