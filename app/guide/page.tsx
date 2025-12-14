export default function Guide() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      {/* 页面标题 */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          🧭 新手指南
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400">
          从零开始，快速融入TWGAME的精彩世界
        </p>
      </div>

      {/* 如何安装和进入服务器 */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
          📥 如何安装和进入服务器
        </h2>

        {/* 步骤说明 */}
        <div className="space-y-6">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold">1</div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">下载Minecraft游戏</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-3">
                如果你还没有Minecraft，请从官方启动器下载并安装游戏。
                推荐使用官方启动器以获得最佳体验。
              </p>
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  <strong>支持版本：</strong> Minecraft Java Edition 1.20.1 - 1.20.4
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold">2</div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">下载服务器整合包</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-3">
                为获得完整游戏体验，我们推荐下载官方整合包。它包含了所有必要的模组和资源包。
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button className="bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-lg transition-colors">
                  📦 下载TWGAME整合包 (推荐)
                </button>
                <button className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg transition-colors">
                  🎯 下载官方启动器
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold">3</div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">安装整合包</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-3">
                打开下载的整合包，按照安装向导完成安装过程。安装过程中会自动配置所有模组。
              </p>
              <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-400">
                <div className="flex">
                  <div className="ml-3">
                    <p className="text-sm text-yellow-800 dark:text-yellow-200">
                      <strong>注意：</strong> 安装过程中请确保网络连接稳定，首次启动可能需要较长时间下载资源。
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold">4</div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">进入服务器</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-3">
                启动游戏后，点击多人游戏，添加服务器。
              </p>
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 font-mono text-sm">
                <p><strong>服务器地址：</strong> play.twilightcraft.net</p>
                <p><strong>端口：</strong> 25565</p>
                <p><strong>版本：</strong> 1.20.1 - 1.20.4</p>
              </div>
              <button className="mt-3 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors">
                📋 复制服务器地址
              </button>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold">5</div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">开始游戏</h3>
              <p className="text-gray-600 dark:text-gray-400">
                成功连接服务器后，你会出生在新手村。跟随新手教程，了解服务器的基本玩法和规则。
                建议先参观主城，了解各种设施的位置。
              </p>
            </div>
          </div>
        </div>

        {/* 视频教程 */}
        <div className="mt-8">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">📹 视频教程</h3>
          <div className="bg-gray-100 dark:bg-gray-700 rounded-lg h-64 flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-4">🎬</div>
              <p className="text-gray-600 dark:text-gray-400">新手入门视频教程</p>
              <p className="text-sm text-gray-500 dark:text-gray-500">观看完整的新手指南视频</p>
            </div>
          </div>
        </div>
      </div>

      {/* 常见问题FAQ */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
          ❓ 常见问题 (FAQ)
        </h2>

        <div className="space-y-6">
          <div className="border-b border-gray-200 dark:border-gray-700 pb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
              Q: 服务器支持哪些Minecraft版本？
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              A: 服务器支持Minecraft Java Edition 1.20.1 - 1.20.4版本。为获得最佳体验，我们推荐使用官方整合包。
            </p>
          </div>

          <div className="border-b border-gray-200 dark:border-gray-700 pb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
              Q: 如何获得初始资源和装备？
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              A: 新玩家会自动获得新手礼包，包含基础工具和资源。也可以通过完成新手任务或参观商店获取更多物品。
            </p>
          </div>

          <div className="border-b border-gray-200 dark:border-gray-700 pb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
              Q: 服务器有哪些游戏模式？
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              A: 服务器提供生存、创造、冒险等多种模式。主世界为生存模式，资源世界为创造模式，还有专门的建筑竞赛区域。
            </p>
          </div>

          <div className="border-b border-gray-200 dark:border-gray-700 pb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
              Q: 如何与其他玩家交易？
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              A: 服务器有多种交易方式：市场系统、拍卖行、玩家商店。也可以使用/trade命令进行私人交易。
            </p>
          </div>

          <div className="border-b border-gray-200 dark:border-gray-700 pb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
              Q: 遇到技术问题怎么办？
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              A: 如果遇到连接问题或游戏崩溃，请先检查你的Minecraft版本是否正确。然后查看控制台错误信息，
              并在Discord或论坛反馈区寻求帮助。
            </p>
          </div>
        </div>
      </div>

      {/* 服务器规则与行为准则 */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
          📜 服务器规则与行为准则
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* 基本规则 */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">基本规则</h3>
            <ul className="space-y-3 text-gray-600 dark:text-gray-400">
              <li className="flex items-start">
                <span className="text-red-500 mr-2">•</span>
                禁止使用任何形式的作弊软件或外挂
              </li>
              <li className="flex items-start">
                <span className="text-red-500 mr-2">•</span>
                尊重所有玩家，禁止任何形式的骚扰或歧视
              </li>
              <li className="flex items-start">
                <span className="text-red-500 mr-2">•</span>
                禁止恶意破坏他人建筑或物品
              </li>
              <li className="flex items-start">
                <span className="text-red-500 mr-2">•</span>
                禁止在公共频道发送垃圾信息或广告
              </li>
              <li className="flex items-start">
                <span className="text-red-500 mr-2">•</span>
                保护服务器生态环境，合理开采资源
              </li>
            </ul>
          </div>

          {/* 行为准则 */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">行为准则</h3>
            <ul className="space-y-3 text-gray-600 dark:text-gray-400">
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                积极参与社区活动，分享你的创意和经验
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                帮助新玩家熟悉服务器环境
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                保持良好的游戏礼仪和沟通方式
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                参与建筑竞赛和创意活动
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                及时报告发现的问题或建议
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border-l-4 border-red-400">
          <div className="flex">
            <div className="ml-3">
              <p className="text-sm text-red-800 dark:text-red-200">
                <strong>违规处理：</strong> 首次轻微违规给予警告，严重违规或屡犯将给予临时或永久封禁处罚。
                所有处罚决定以维护服务器和谐环境为首要考虑。
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 联系与反馈 */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
          📞 联系我们与反馈
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* 联系方式 */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">联系方式</h3>
            <div className="space-y-4">
              <div className="flex items-center">
                <span className="text-2xl mr-4">💬</span>
                <div>
                  <div className="font-semibold text-gray-900 dark:text-gray-100">Discord服务器</div>
                  <div className="text-gray-600 dark:text-gray-400">discord.gg/twilightcraft</div>
                </div>
              </div>

              <div className="flex items-center">
                <span className="text-2xl mr-4">📧</span>
                <div>
                  <div className="font-semibold text-gray-900 dark:text-gray-100">邮箱</div>
                  <div className="text-gray-600 dark:text-gray-400">support@twilightcraft.net</div>
                </div>
              </div>

              <div className="flex items-center">
                <span className="text-2xl mr-4">🌐</span>
                <div>
                  <div className="font-semibold text-gray-900 dark:text-gray-100">官方网站论坛</div>
                  <div className="text-gray-600 dark:text-gray-400">forum.twilightcraft.net</div>
                </div>
              </div>
            </div>
          </div>

          {/* 反馈表单 */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">提交反馈</h3>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  反馈类型
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100">
                  <option>游戏问题</option>
                  <option>服务器建议</option>
                  <option>违规举报</option>
                  <option>技术支持</option>
                  <option>其他</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  您的游戏ID
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  placeholder="输入您的Minecraft用户名"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  反馈内容
                </label>
                <textarea
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  placeholder="请详细描述您的问题或建议..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md transition-colors"
              >
                提交反馈
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
