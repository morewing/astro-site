import { defineConfig, presetWind4 } from 'unocss'

export default defineConfig({
  presets: [
    // Tailwind CSS 4 compatible preset
    // 关闭自带 reset，避免覆盖 Starlight 主题的标题字号等基础样式
    presetWind4({
      preflights: {
        reset: false,
      },
      // 深色模式跟随 Starlight 的主题状态（html[data-theme]），而不是系统 prefers-color-scheme，
      // 这样顶栏的主题轮替按钮切换后 dark: / light: 工具类会立刻生效
      dark: {
        dark: '[data-theme="dark"]',
        light: '[data-theme="light"]',
      },
    }),
  ],
})
