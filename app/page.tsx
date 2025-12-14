import LiveStats from "./components/LiveStats";

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      {/* 服务器简介区域 */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          欢迎来到 TWGAME
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-8">
          这里是Minecraft的终极冒险乐园！我们提供精心设计的生存世界，丰富的模组玩法，
          以及一个充满创造力和友爱的玩家社区。无论你是建筑大师、红石工程师还是探险家，
          这里都有你的精彩时刻。
        </p>
        <div className="flex flex-wrap justify-center gap-4 text-sm">
          <span className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full">生存模式</span>
          <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full">RPG冒险</span>
          <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-full">科技魔法</span>
          <span className="px-3 py-1 bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 rounded-full">建筑竞赛</span>
        </div>
      </div>

      {/* 服务器状态和快速加入 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
        {/* 实时服务器状态 */}
        <div className="lg:col-span-2">
          <LiveStats />
        </div>

        {/* 快速加入引导 */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">快速加入服务器</h2>

          {/* 服务器信息 */}
          <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 mb-6">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">服务器地址:</span>
                <code className="bg-gray-200 dark:bg-gray-600 px-2 py-1 rounded text-sm">play.twilightcraft.net</code>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">端口:</span>
                <code className="bg-gray-200 dark:bg-gray-600 px-2 py-1 rounded text-sm">25565</code>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">版本:</span>
                <span className="text-purple-600 dark:text-purple-400 font-semibold">1.20.1 - 1.20.4</span>
              </div>
            </div>
          </div>

          {/* 复制按钮 */}
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors mb-4">
            📋 复制服务器地址
          </button>

          {/* 下载启动器 */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">下载官方启动器</h3>
            <div className="grid grid-cols-1 gap-3">
              <button className="flex items-center justify-between bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-lg transition-colors">
                <div className="flex items-center">
                  <span className="mr-3">📦</span>
                  <div className="text-left">
                    <div className="font-semibold">TWGAME 整合包</div>
                    <div className="text-sm opacity-90">包含所有模组和配置</div>
                  </div>
                </div>
                <span className="text-sm">下载</span>
              </button>

              <button className="flex items-center justify-between bg-purple-600 hover:bg-purple-700 text-white py-3 px-4 rounded-lg transition-colors">
                <div className="flex items-center">
                  <span className="mr-3">🎯</span>
                  <div className="text-left">
                    <div className="font-semibold">官方启动器</div>
                    <div className="text-sm opacity-90">一键启动，自动配置</div>
                  </div>
                </div>
                <span className="text-sm">下载</span>
              </button>
            </div>
          </div>

          {/* 加入步骤提示 */}
          <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border-l-4 border-yellow-400">
            <div className="flex">
              <div className="ml-3">
                <p className="text-sm text-yellow-800 dark:text-yellow-200">
                  <strong>新玩家提示：</strong> 加入服务器前请查看
                  <a href="/guide" className="underline hover:text-yellow-600 dark:hover:text-yellow-400">新手指南</a>
                  ，了解服务器规则和玩法。
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>


    </div>
  );
}
