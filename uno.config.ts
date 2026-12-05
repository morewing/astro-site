import { defineConfig, presetWind4 } from 'unocss'

export default defineConfig({
  presets: [
    // Tailwind CSS 4 compatible preset
    // 关闭自带 reset，避免覆盖 Starlight 主题的标题字号等基础样式
    presetWind4({
      preflights: {
        reset: false,
      },
    }),
  ],
})
