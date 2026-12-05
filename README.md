# astro-site

基于 Astro + Starlight 的中文文档站，使用 TypeScript、Preact 与 UnoCSS，pnpm 管理依赖。

[![Built with Starlight](https://astro.badg.es/v2/built-with-starlight/tiny.svg)](https://starlight.astro.build)

## 快速开始

```bash
pnpm install
pnpm dev      # 开发服务器 http://0.0.0.0:35000
pnpm build    # 构建到 dist/
pnpm preview  # 预览构建产物
```

> 需要 Node.js LTS（开发与构建使用的版本为 v26.14.0）。

## 技术栈

| 项目 | 选型 | 说明 |
| :--- | :--- | :--- |
| 框架 | Astro 7 | 静态站点构建 |
| 文档模板 | Starlight 0.43 | 侧边栏、Pagefind 搜索、目录、上一页/下一页 |
| 语言 | TypeScript | `astro/tsconfigs/strict`，`jsxImportSource: preact` |
| 交互 | Preact 11 | `@astrojs/preact`，示例组件 `src/components/Counter.tsx` |
| 样式 | UnoCSS 66 | `@unocss/astro` + `presetWind4`（Tailwind CSS 4 兼容预设） |
| 包管理 | pnpm 11 | `packageManager: pnpm@11.7.0` |
| 运行环境 | Node.js LTS | fnm 管理，默认指向 v26.14.0 |

## 自定义改动摘要

### 1. 站点语言：简体中文，且不启用 i18n

`astro.config.mjs` 只声明根语言，走 Starlight 的单语言模式：

```js
locales: {
  root: { label: '简体中文', lang: 'zh-CN' },
}
```

- `<html lang="zh-CN">`，内置 UI（搜索、目录、翻页等）全部中文
- 没有多语言表，因此没有语言切换器、没有 `/zh-CN` 路由前缀、也没有 i18n 内容集合
- 构建时原有的 `collection "i18n" does not exist` 告警随之消失

### 2. 主题切换：单图标按钮轮替

用 `components: { ThemeSelect: './src/components/ThemeSelect.astro' }` 覆盖 Starlight 自带的下拉选择器：

- 单个圆形按钮，只显示当前模式对应的图标（笔记本 / 太阳 / 月亮），无文字标签
- 点击按 **跟随系统 → 浅色 → 深色 → 跟随系统** 循环
- 沿用 `localStorage['starlight-theme']`，刷新保持；跟随系统时监听系统配色变化
- `aria-label` / `title` 随状态更新为「切换主题（当前：深色）」，内联脚本预置图标避免闪烁

### 3. 窄屏深色主题下的菜单按钮

Starlight 移动端菜单按钮默认是纯白底 + 黑图标，深色界面里过于刺眼。`src/styles/custom.css` 在 `max-width: 49.999rem` 且 `data-theme='dark'` 时改为：

- 底色 `--sl-color-gray-5`，展开菜单时用 `--sl-color-gray-4`
- 前景色 `--sl-color-gray-1`，与窄屏搜索图标的取色完全一致

### 4. 字体与代码块中英混排

`src/styles/custom.css` 覆盖 Starlight 的字体入口变量：

- `--sl-font`：Inter → 系统 UI 字体（macOS / Windows / Linux / Android）→ 中文字体（PingFang SC、微软雅黑、Noto Sans SC、思源黑体、文泉驿）
- `--sl-font-mono`：JetBrains Mono / Fira Code / Cascadia / SF Mono / Menlo / Consolas → 中文等宽回退（Sarasa Mono SC、Noto Sans Mono CJK SC）
- 行内代码统一为等宽栈（默认会继承正文比例字体，中英混排基线不齐）
- 代码块关闭连字（`font-variant-ligatures: none`、`liga: 0`、`calt: 0`）并统一 `letter-spacing: 0.01em`，覆盖 `.expressive-code` 的 `pre` / `code` / `.ec-line` / `textarea`
- 所有字体均为系统栈，无外部字体请求，离线也能正常渲染

### 5. 开发服务器

```js
server: { host: '0.0.0.0', port: 35000 }
```

便于局域网 / 云主机直接访问预览。

### 6. UnoCSS 深色模式联动

`presetWind4` 的默认 `dark:` 变体跟随系统 `prefers-color-scheme`，与站内的主题轮替按钮脱钩。已改为匹配 Starlight 写在 `<html>` 上的 `data-theme`：

```ts
presetWind4({
  preflights: { reset: false },
  dark: {
    dark: '[data-theme="dark"]',
    light: '[data-theme="light"]',
  },
})
```

效果：点击顶栏主题按钮后，组件里的 `dark:` / `light:` 工具类立即切换，无需刷新；Starlight 在首屏内联脚本中就已确定 `data-theme`（`auto` 时解析为实际明暗），因此不会出现先按系统偏好渲染的闪烁。`/components-showcase/` 的「UnoCSS 深色模式联动」小节可直接验证。

### 7. 文档内容

除模板自带示例外，新增两页验证与说明文档：

- `/components-showcase/`：Markdown 能力 + Starlight 内置组件 + 自定义扩展组件演示
- `/typography-stress-test/`：极端排版测试（超长中英混排、超长 URL、宽表格、长代码行等）

首页插图换成了自绘的 `src/assets/houston.svg`（纯文本、可版本化）。

## 目录结构

```
.
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   └── houston.svg          # 首页 hero 插图
│   ├── components/
│   │   ├── Counter.tsx          # Preact 演示组件
│   │   └── ThemeSelect.astro    # 覆盖 Starlight 主题切换器
│   ├── content/
│   │   └── docs/                # 所有文档页面
│   ├── content.config.ts
│   └── styles/
│       └── custom.css           # 字体、菜单按钮等自定义样式
├── astro.config.mjs             # Starlight / Preact / UnoCSS 集成与站点配置
├── uno.config.ts                # presetWind4
├── package.json
└── tsconfig.json
```

## 常用命令

| 命令 | 作用 |
| :--- | :--- |
| `pnpm install` | 安装依赖 |
| `pnpm dev` | 启动开发服务器（`0.0.0.0:35000`，支持热更新） |
| `pnpm build` | 构建到 `dist/` |
| `pnpm preview` | 预览构建产物 |
| `pnpm astro ...` | 执行 Astro CLI 命令 |

开发服务器支持后台模式：`pnpm astro dev --background`，配套 `astro dev status` / `astro dev logs` / `astro dev stop`。

## 说明

- `pnpm-lock.yaml` 只在本地保留：GitHub 连接器单次提交体积有限，152 KB 的 lock 未随首个提交推送；clone 后直接 `pnpm install` 即可。
- 未设置 `site`，sitemap 集成暂时跳过。
- 构建完成后 Pagefind 会基于全部页面生成本地搜索索引。

## 参考

- [Starlight 文档](https://starlight.astro.build/)
- [Astro 文档](https://docs.astro.build)
- [UnoCSS 文档](https://unocss.dev/)
