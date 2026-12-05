---
title: 极端排版测试
description: 用于检查字体、换行、溢出与中英混排的极端内容用例。
sidebar:
  badge: 测试
---

本页不是教学文档，而是**渲染压力测试页**：把容易出问题的文本形态集中放进来，用来验证字体栈、换行策略、代码块横向滚动与表格宽度在极端内容下的表现。

## 1. 超长无空格中英混排

中文与英文之间没有空格、没有断句，`pnpm install`和`pnpm build`之间也不留空隙，Astro7.4.14Starlight0.43.2Preact11.2.0UnoCSS66.13.0pnpm11.7.0Node.js26.14.0全部连写在一起，看看中英文在同一个行盒里是否仍能保持基线对齐、字宽均匀，这一段刻意不提供任何空格与标点作为断行机会。

## 2. 超长 URL 与哈希

https://example.com/a/very/long/path/segment/that/keeps/going/and/going/with/no/breaks/at/all?query=astro&starlight=zh-CN&preset=wind4&port=35000&mode=background

`a1b2c3d4e5f60718293a4b5c6d7e8f901a2b3c4d5e6f708192a3b4c5d6e7f8091a2b3c4d5e6f7`

## 3. 超长英文单词

Pneumonoultramicroscopicsilicovolcanoconiosisandthensomeextracharactersappendedtomakethislineevenlongerthanusualtoseewhattodoaboutoverflowinparagraphs

## 4. 全角标点密集

，。、；：？！“”‘’（）【】《》——……，。、；：？！“”‘’（）【】《》——……，。、；：？！“”‘’（）【】《》——……

## 5. 数字、单位与符号

温度 25.5℃，误差 ±0.75℃，压力 1013.25 hPa，速度 120 km/h，容量 1.5 TB，功耗 65 W，分辨率 3840×2160，比例 1:1.5，区间 0 ≤ x < 1，幂 2²³，根号 √2 ≈ 1.414，积分 ∫₀¹ f(x) dx，希腊字母 α β γ δ ε ζ η θ。

## 6. 行内代码长串

单行超长命令：`curl -fsSL https://example.com/install.sh | sh -s -- --dir=/usr/local/bin --enable-feature=mixed-cjk-and-latin --verbose --no-color`

带中文的路径：`src/content/docs/极端排版测试.md` 与 `src/styles/custom.css`。

## 7. 超长代码行（含中文注释与长 token）

```bash
# 这一行同时包含英文命令、中文字符、“中文引号”、单引号'与双引号"以及很长很长的参数串，用来检查横向滚动与自动换行策略是否一致
pnpm astro add unocss --yes --config=./uno.config.ts --integrations=preact,starlight,mdx,sitemap,robots,tailwindcss --log-level=warn --no-install --verbose --dry-run
```

```ts
// 中文注释：这是一段刻意拉长的类型声明，用来检查代码块内中英混排时等宽栅格是否被全角字符撑开
const extremelyLongIdentifierForTypographyTesting: Record<string, { readonly title: string; readonly description: string; readonly href: string; readonly badge?: string }> = {};
```

## 8. 八列宽表格

| 序号 | 模块 | 版本 | 用途 | 维护方 | 是否自定义 | 备注说明（中英混排） | 链接 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | astro | 7.4.14 | 静态构建 | Astro 团队 | 否 | framework core | https://astro.build |
| 2 | @astrojs/starlight | 0.43.2 | 文档主题 | Starlight | 部分覆盖 | 主题切换器被 `ThemeSelect.astro` 替换 | https://starlight.astro.build |
| 3 | @astrojs/preact | 6.1.6 | 交互渲染 | Astro | 是 | 通过 `client:load` / `client:visible` 水合 | https://docs.astro.build |
| 4 | unocss | 66.13.0 | 原子化 CSS | UnoCSS | 是 | `presetWind4` 与 Tailwind CSS 4 语义对齐 | https://unocss.dev |

## 9. 深层嵌套列表与引用

> 一级引用：下面嵌套四层列表，并在每层混入中文、英文与行内代码。
>
> 1. 第一层：`locale: 'zh-CN'`
>    - 第二层：sitemap 未启用
>      - 第三层：Pagefind 索引
>        - 第四层：`dist/_astro/` 产物目录，内容极长时依然要保持缩进对齐
>
> 2. 第一层第二项：窄屏菜单按钮改为灰色底

## 10. 超长标题

### 这是一个非常非常长的三级标题它同时包含EnglishWordsAndNumbers2026用来检查标题在窄容器中如何折行、行高是否被撑开、以及和正文之间的间距是否仍然协调统一

## 11. Emoji、符号与箭头

🚀 ✨ 🧑‍🚀 🔥 ✅ ❌ ⚠️ ℹ️ → ← ↑ ↓ ⇒ ⇐ ⟶ ⟵ 🌓 ☀️ 🌙 📄 🗂️，混排测试：点击 → 切换主题 → 跟随系统 → 浅色 → 深色 → 循环。

## 12. 分隔线与连续符号

---

***

`--------` `========` `==========` `////////////////`

## 13. 极端换行与空行

段落一结束。



上面留了两个空行（Markdown 会被折叠为一个段落间隔）。

## 14. 结语

如果以上内容在任意主题、任意宽度下都没有出现叠字、错位、横向溢出失控或标点悬挂异常，说明字体栈与换行策略是可靠的。窄屏请重点检查第 2 节（URL）与第 8 节（表格）。
