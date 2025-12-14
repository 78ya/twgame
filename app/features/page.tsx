export default function Features() {
  return (
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      {/* 页面标题 */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          ✨ 服务器特色
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
          探索TWGAME的独特玩法和精彩内容，打造你的专属冒险之旅
        </p>
      </div>

      {/* 特色内容区域 - 暂时显示建设中 */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-16 text-center">
        <div className="text-6xl mb-6">🚧</div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          特色内容建设中
        </h2>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-8">
          我们正在精心准备服务器的特色玩法介绍，包括RPG系统、科技魔法融合、
          建筑竞赛、特殊活动等精彩内容。敬请期待！
        </p>
        <div className="flex justify-center space-x-4">
          <div className="px-4 py-2 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm">
            🏰 RPG冒险系统
          </div>
          <div className="px-4 py-2 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full text-sm">
            ⚗️ 科技与魔法
          </div>
          <div className="px-4 py-2 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-full text-sm">
            🏆 建筑竞赛
          </div>
          <div className="px-4 py-2 bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 rounded-full text-sm">
            🎪 节日活动
          </div>
        </div>
      </div>
    </div>
  );
}
