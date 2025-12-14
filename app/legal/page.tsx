export default function Legal() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      {/* 页面标题 */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          ⚖️ 法务与隐私
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400">
          了解我们的服务条款、隐私政策和相关规定
        </p>
      </div>

      {/* 导航标签 */}
      <div className="flex justify-center mb-8">
        <div className="bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
          <button className="px-6 py-2 rounded-md text-sm font-medium bg-blue-600 text-white">
            服务条款
          </button>
          <button className="px-6 py-2 rounded-md text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100">
            隐私政策
          </button>
          <button className="px-6 py-2 rounded-md text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100">
            未成年人保护
          </button>
        </div>
      </div>

      {/* 服务条款 */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
          📋 服务条款
        </h2>

        <div className="prose prose-gray dark:prose-invert max-w-none">
          <div className="text-sm text-gray-500 dark:text-gray-400 mb-6">
            最后更新日期：2024年12月15日 | 生效日期：2024年12月15日
          </div>

          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mt-6 mb-3">1. 服务概述</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            TWGAME（以下简称"我们"或"服务器"）是由TWGAME团队运营的Minecraft游戏服务器。
            本服务条款（以下简称"条款"）规定了您使用我们服务的权利和义务。请仔细阅读本条款，
            使用我们的服务即表示您同意遵守本条款的所有规定。
          </p>

          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mt-6 mb-3">2. 用户资格</h3>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 mb-4 space-y-2">
            <li>您必须年满13周岁才能使用我们的服务</li>
            <li>未成年人使用服务需征得监护人同意</li>
            <li>您承诺提供真实、准确的个人信息</li>
            <li>您对自己的账号和密码负全部责任</li>
          </ul>

          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mt-6 mb-3">3. 服务使用规则</h3>
          <div className="space-y-4">
            <h4 className="font-medium text-gray-900 dark:text-gray-100">3.1 游戏行为规范</h4>
            <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
              <li>禁止使用任何形式的作弊软件、外挂或第三方工具</li>
              <li>禁止恶意破坏、盗窃或干扰其他玩家的正常游戏</li>
              <li>禁止在游戏中使用侮辱性、歧视性或不当语言</li>
              <li>禁止发布虚假信息或散布谣言</li>
              <li>禁止商业广告或垃圾信息的发布</li>
            </ul>

            <h4 className="font-medium text-gray-900 dark:text-gray-100">3.2 知识产权</h4>
            <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
              <li>服务器内的建筑、设计和创意内容受著作权保护</li>
              <li>未经许可，不得复制、传播或商业使用他人作品</li>
              <li>鼓励分享和展示优秀作品，但需注明原作者</li>
            </ul>

            <h4 className="font-medium text-gray-900 dark:text-gray-100">3.3 经济系统</h4>
            <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
              <li>服务器内货币和物品交易需遵守公平原则</li>
              <li>禁止恶意操纵市场价格或进行诈骗交易</li>
              <li>支持合理的玩家间交易，但需自行承担风险</li>
            </ul>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mt-6 mb-3">4. 违规处理</h3>
          <div className="space-y-4">
            <p className="text-gray-600 dark:text-gray-400">
              我们有权对违反本条款的行为采取以下措施：
            </p>
            <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
              <li>口头或书面警告</li>
              <li>临时封禁账号（1小时至7天）</li>
              <li>永久封禁账号</li>
              <li>删除违规内容或建筑</li>
              <li>在严重情况下，采取法律行动</li>
            </ul>
            <p className="text-gray-600 dark:text-gray-400">
              处罚决定由管理员团队根据违规严重程度和过往记录综合考虑。
            </p>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mt-6 mb-3">5. 服务中断与维护</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            我们会定期进行服务器维护，以确保服务质量和安全性。维护期间可能导致服务暂时中断，
            我们会在官方网站和Discord上提前公告。非计划性的服务中断，我们会尽力在最短时间内恢复服务。
          </p>

          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mt-6 mb-3">6. 免责声明</h3>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 mb-4 space-y-2">
            <li>我们不保证服务100%无中断或无错误</li>
            <li>玩家自行承担游戏过程中可能的风险和损失</li>
            <li>我们不对第三方链接或内容承担责任</li>
            <li>服务器数据可能因技术原因丢失，建议定期备份重要数据</li>
          </ul>

          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mt-6 mb-3">7. 条款修改</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            我们保留修改本服务条款的权利。重大变更会在官方网站上公告，并提前7天通知。
            继续使用服务即表示您同意修改后的条款。
          </p>

          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mt-6 mb-3">8. 联系我们</h3>
          <p className="text-gray-600 dark:text-gray-400">
            如果您对本条款有任何疑问，请通过以下方式联系我们：
          </p>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
            <li>邮箱：legal@twilightcraft.net</li>
            <li>Discord：discord.gg/twilightcraft</li>
            <li>官方网站论坛：forum.twilightcraft.net</li>
          </ul>
        </div>
      </div>

      {/* 隐私政策 */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
          🔒 隐私政策
        </h2>

        <div className="prose prose-gray dark:prose-invert max-w-none">
          <div className="text-sm text-gray-500 dark:text-gray-400 mb-6">
            最后更新日期：2024年12月15日
          </div>

          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mt-6 mb-3">1. 信息收集</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            我们致力于保护您的隐私。本隐私政策说明了我们在运营TWGAME服务器时如何收集、使用和保护您的个人信息。
          </p>

          <div className="space-y-4">
            <h4 className="font-medium text-gray-900 dark:text-gray-100">1.1 自动收集的信息</h4>
            <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
              <li>IP地址和地理位置信息</li>
              <li>设备信息（操作系统、浏览器类型等）</li>
              <li>游戏行为数据（在线时长、游戏统计等）</li>
              <li>服务器连接日志</li>
            </ul>

            <h4 className="font-medium text-gray-900 dark:text-gray-100">1.2 用户提供的信息</h4>
            <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
              <li>Minecraft用户名和UUID</li>
              <li>网站注册时提供的邮箱地址</li>
              <li>反馈和支持请求中的信息</li>
              <li>论坛或社区发布的公开内容</li>
            </ul>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mt-6 mb-3">2. 信息使用</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            我们收集的信息主要用于：
          </p>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
            <li>提供和维护服务器服务</li>
            <li>检测和防止违规行为</li>
            <li>改进游戏体验和服务器性能</li>
            <li>处理用户反馈和支持请求</li>
            <li>发送重要通知和更新信息</li>
            <li>生成匿名统计数据用于分析</li>
          </ul>

          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mt-6 mb-3">3. 信息共享</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            我们承诺不会出售、出租或以其他方式商业化您的个人信息。我们仅在以下情况下共享信息：
          </p>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
            <li>获得您的明确同意</li>
            <li>遵守法律法规要求</li>
            <li>保护服务器和其他用户的权益</li>
            <li>与服务提供商共享（仅限必要的技术支持）</li>
          </ul>

          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mt-6 mb-3">4. 数据安全</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            我们采用行业标准的安全措施保护您的个人信息：
          </p>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
            <li>数据加密传输和存储</li>
            <li>定期安全审计和漏洞扫描</li>
            <li>限制访问权限，仅授权人员可访问</li>
            <li>定期备份和灾难恢复计划</li>
          </ul>

          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mt-6 mb-3">5. Cookie使用</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            我们的网站使用Cookie来改善用户体验，包括：
          </p>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
            <li>记住您的语言偏好和主题设置</li>
            <li>分析网站访问统计</li>
            <li>提供个性化的内容推荐</li>
          </ul>
          <p className="text-gray-600 dark:text-gray-400">
            您可以随时在浏览器设置中禁用Cookie，但这可能影响网站功能。
          </p>

          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mt-6 mb-3">6. 用户权利</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            根据适用的隐私法律法规，您享有以下权利：
          </p>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
            <li>访问我们收集的关于您的个人信息</li>
            <li>更正不准确或不完整的个人信息</li>
            <li>删除您的个人信息（在某些情况下）</li>
            <li>反对或限制我们处理您的个人信息</li>
            <li>数据可移植性</li>
          </ul>

          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mt-6 mb-3">7. 未成年人隐私</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            我们重视未成年人的隐私保护。如果您未满18周岁，请在监护人指导下使用我们的服务。
            我们不会故意收集13周岁以下儿童的个人信息。
          </p>

          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mt-6 mb-3">8. 政策更新</h3>
          <p className="text-gray-600 dark:text-gray-400">
            我们可能会不定期更新本隐私政策。重大变更会在官方网站上公告。
            继续使用服务即表示您同意更新后的政策。
          </p>
        </div>
      </div>

      {/* 未成年人保护 */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
          🛡️ 未成年人保护声明
        </h2>

        <div className="prose prose-gray dark:prose-invert max-w-none">
          <div className="text-sm text-gray-500 dark:text-gray-400 mb-6">
            最后更新日期：2024年12月15日
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6 mb-6 border-l-4 border-blue-400">
            <div className="flex">
              <div className="ml-3">
                <p className="text-sm text-blue-800 dark:text-blue-200">
                  <strong>重要提醒：</strong> 未成年人参与网络游戏需在监护人指导下进行。
                  游戏时间应适当控制，避免影响学习和生活。
                </p>
              </div>
            </div>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mt-6 mb-3">1. 年龄限制</h3>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 mb-4 space-y-2">
            <li>13周岁以下儿童禁止使用我们的服务</li>
            <li>13-18周岁未成年人需征得监护人同意</li>
            <li>我们会通过多种方式验证用户年龄</li>
            <li>发现未成年人违规使用将立即封禁账号</li>
          </ul>

          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mt-6 mb-3">2. 监护人责任</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            监护人应当：
          </p>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
            <li>监督子女的游戏活动和时间</li>
            <li>了解服务器规则和游戏内容</li>
            <li>指导子女正确使用网络服务</li>
            <li>及时发现并制止不当行为</li>
            <li>保护子女的个人信息安全</li>
          </ul>

          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mt-6 mb-3">3. 内容分级</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            我们的服务器包含以下内容，请监护人根据子女年龄和成熟度判断是否适合：
          </p>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
            <li>冒险和生存玩法（适合13岁以上）</li>
            <li>多人合作和竞争（需注意社交互动）</li>
            <li>创意建筑和红石电路（鼓励创造力）</li>
            <li>经济系统和交易（学习资源管理）</li>
          </ul>

          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mt-6 mb-3">4. 安全措施</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            我们实施的未成年人保护措施：
          </p>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
            <li>聊天内容审核和过滤系统</li>
            <li>举报机制，及时处理不当行为</li>
            <li>家长控制工具（开发中）</li>
            <li>游戏时间提醒和限制建议</li>
            <li>隐私保护，防止个人信息泄露</li>
          </ul>

          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mt-6 mb-3">5. 问题处理</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            如果发现未成年人相关问题：
          </p>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
            <li>立即联系管理员团队处理</li>
            <li>提供详细的问题描述和证据</li>
            <li>我们会在24小时内响应并调查</li>
            <li>严重情况将上报相关部门</li>
          </ul>

          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mt-6 mb-3">6. 健康提醒</h3>
          <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-400">
            <div className="flex">
              <div className="ml-3">
                <p className="text-sm text-yellow-800 dark:text-yellow-200">
                  <strong>游戏健康指南：</strong>
                  控制游戏时间，每日不超过2小时；注意用眼卫生，每小时休息10分钟；
                  平衡学习、生活和娱乐；遇到问题及时寻求帮助。
                </p>
              </div>
            </div>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mt-6 mb-3">7. 联系我们</h3>
          <p className="text-gray-600 dark:text-gray-400">
            如果您是监护人，对未成年人保护有疑问或发现相关问题，请联系：
          </p>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
            <li>专门邮箱：guardian@twilightcraft.net</li>
            <li>紧急联系：admin@twilightcraft.net</li>
            <li>工作时间：周一至周五 9:00-18:00</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
