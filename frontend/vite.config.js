import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import { institute } from './src/config/institute.js'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    {
      name: 'institute-html-title',
      transformIndexHtml(html) {
        return html.replaceAll('%INSTITUTE_NAME%', institute.name)
      },
    },
  ],
  base: '/',
})
