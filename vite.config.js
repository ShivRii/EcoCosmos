
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],

  server: {
    proxy: {
      '/api/nasa-temperature': {
        target: 'https://data.giss.nasa.gov',
        changeOrigin: true,
        rewrite: () =>
          '/gistemp/tabledata_v4/GLB.Ts+dSST.csv',
      },
    },
  },
})
