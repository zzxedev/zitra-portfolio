import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { profile } from './src/data/profile.ts'
import { copy } from './src/i18n/copy.ts'

export default defineConfig({
  // Keep the static build usable both at / and under a GitHub Pages project path.
  base: './',
  plugins: [
    react(), tailwindcss(),
    {
      name: 'portfolio-metadata',
      transformIndexHtml() {
        return [
          { tag: 'title', children: [profile.name + ' Portfolio', copy.en.role.join(' & ')].join(' — ') },
          { tag: 'meta', attrs: { name: 'description', content: copy.en.intro } },
        ]
      },
    },
  ],
})
