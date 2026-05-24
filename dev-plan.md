# TWGAME 项目开发计划

## 一、项目模块清单

### 1. UI 基础组件模块 (`components/ui/`)
| 文件 | 职责 | 行数限制 |
|------|------|----------|
| `Button.tsx` | 按钮组件，支持 primary/secondary 变体 | ≤150 |
| `Card.tsx` | 卡片容器组件 | ≤100 |
| `Modal.tsx` | 模态框组件 | ≤200 |
| `Input.tsx` | 输入框组件 | ≤100 |

### 2. 导航栏模块 (`components/Navigation/`)
| 文件 | 职责 |
|------|------|
| `index.ts` | 统一导出 |
| `Header.tsx` | Logo + 标题区域 |
| `Menu.tsx` | 桌面端导航菜单 |
| `ThemeToggle.tsx` | 主题切换按钮 |
| `MobileMenu.tsx` | 移动端 hamburger 菜单 |

**重构说明**: 将现有 `Navigation.tsx` (192行) 拆分为上述子组件，符合模块化原则。

### 3. 实时状态模块 (`components/LiveStats/`)
| 文件 | 职责 |
|------|------|
| `index.ts` | 统一导出 |
| `StatsCard.tsx` | 单个状态卡片（在线人数/TPS/服务器数） |
| `PlayerChart.tsx` | 玩家在线统计图表 (Recharts AreaChart) |
| `ServerStatus.tsx` | 服务器状态详情展示 |

**重构说明**: 将现有 `LiveStats.tsx` (460行) 拆分为上述子组件。

### 4. 首页横幅模块 (`components/Hero/`) [新建]
| 文件 | 职责 |
|------|------|
| `index.ts` | 统一导出 |
| `Banner.tsx` | 主横幅区域（标题 + 描述 + 标签） |
| `QuickJoin.tsx` | 快速加入引导（服务器地址 + 下载按钮） |

### 5. 底部模块 (`components/Footer/`) [新建]
| 文件 | 职责 |
|------|------|
| `index.ts` | 统一导出 |
| `Links.tsx` | 链接列表 |
| `Copyright.tsx` | 版权信息 |

### 6. API 客户端模块 (`lib/api/`)
| 文件 | 职责 |
|------|------|
| `client.ts` | ApiClient 基类（从 `lib/api.ts` 重构） |
| `navigation.ts` | 导航菜单 API 调用封装 |
| `servers.ts` | 服务器状态 API 调用封装 |

**重构说明**: 将现有 `lib/api.ts` 单文件拆分为模块化结构。

### 7. 工具函数模块 (`lib/utils/`)
| 文件 | 职责 |
|------|------|
| `format.ts` | 格式化函数（formatUptime 等） |
| `cn.ts` | className 合并工具（现有 `cn` 函数） |

### 8. 类型定义模块 (`lib/types/`)
| 文件 | 职责 |
|------|------|
| `navigation.ts` | 导航菜单相关类型 |
| `server.ts` | 服务器状态相关类型 |

### 9. Hooks 模块 (`hooks/`)
| 文件 | 职责 |
|------|------|
| `useTheme.ts` | 主题状态管理 Hook（从 Navigation.tsx 提取） |

---

## 二、模块间依赖关系

```
app/layout.tsx
├── Navigation/          (Header + Menu + ThemeToggle + MobileMenu)
├── Hero/               (Banner + QuickJoin)
├── LiveStats/          (StatsCard + PlayerChart + ServerStatus)
├── Footer/             (Links + Copyright)
└── components/ui/      (Button, Card, Modal, Input)  [被各模块复用]

lib/
├── api/client.ts       [被 hooks 和页面组件依赖]
├── api/navigation.ts   [被 Navigation 模块依赖]
├── api/servers.ts      [被 LiveStats 模块依赖]
├── utils/             [被所有模块复用]
├── types/             [被所有模块复用]
└── hooks/useTheme.ts  [被 Navigation 和 ThemeToggle 依赖]
```

---

## 三、开发优先级排序

### Phase 1: 基础设施 (优先级: 高)
1. **`lib/utils/cn.ts`** - className 合并工具，其他模块都需要 ✅
2. **`lib/types/`** - 类型定义，建立统一类型标准 ✅
3. **`lib/api/`** - API 客户端模块化，重构而非重写 ✅

### Phase 2: UI 基础组件 (优先级: 高)
4. **`components/ui/`** - Button, Card, Modal, Input
   - 新建后再重构其他组件，确保复用

### Phase 3: 功能模块重构 (优先级: 中) ✅
5. **`components/Navigation/`** - 导航栏模块化 ✅
6. **`components/LiveStats/`** - 实时状态模块化 ✅
7. **`hooks/useTheme.ts`** - 主题 Hook ✅

### Phase 4: 新功能模块 (优先级: 中) ✅
8. **`components/Hero/`** - 首页横幅模块 ✅
9. **`components/Footer/`** - 底部模块 ✅

### Phase 5: 页面重构 (优先级: 低) ✅
10. **`app/page.tsx`** - 首页模块化组装 ✅

---

## 四、重构验收标准

- [ ] 每个文件 ≤ 400 行
- [ ] 每个函数 ≤ 150 行
- [ ] 组件使用 PascalCase 命名
- [ ] 工具函数使用 camelCase 命名
- [ ] 类型/接口使用 PascalCase 命名
- [ ] 模块内使用 `index.ts` 统一导出
- [ ] `npm run lint` 无错误
- [ ] 页面功能保持不变

---

## 五、文件变更清单

| 操作 | 路径 |
|------|------|
| **新建** | `components/ui/Button.tsx` |
| **新建** | `components/ui/Card.tsx` |
| **新建** | `components/ui/Modal.tsx` |
| **新建** | `components/ui/Input.tsx` |
| **新建** | `components/Navigation/index.ts` |
| **新建** | `components/Navigation/Header.tsx` |
| **新建** | `components/Navigation/Menu.tsx` |
| **新建** | `components/Navigation/ThemeToggle.tsx` |
| **新建** | `components/Navigation/MobileMenu.tsx` |
| **新建** | `components/LiveStats/index.ts` |
| **新建** | `components/LiveStats/StatsCard.tsx` |
| **新建** | `components/LiveStats/PlayerChart.tsx` |
| **新建** | `components/LiveStats/ServerStatus.tsx` |
| **新建** | `components/Hero/index.ts` |
| **新建** | `components/Hero/Banner.tsx` |
| **新建** | `components/Hero/QuickJoin.tsx` |
| **新建** | `components/Footer/index.ts` |
| **新建** | `components/Footer/Links.tsx` |
| **新建** | `components/Footer/Copyright.tsx` |
| **新建** | `lib/api/client.ts` |
| **新建** | `lib/api/navigation.ts` |
| **新建** | `lib/api/servers.ts` |
| **新建** | `lib/utils/format.ts` |
| **新建** | `lib/utils/cn.ts` |
| **新建** | `lib/types/navigation.ts` |
| **新建** | `lib/types/server.ts` |
| **新建** | `hooks/useTheme.ts` |
| **删除** | `app/components/Navigation.tsx` (合并到模块) |
| **删除** | `app/components/LiveStats.tsx` (合并到模块) |
| **删除** | `lib/api.ts` (拆分为 lib/api/) |
| **重构** | `app/page.tsx` |
