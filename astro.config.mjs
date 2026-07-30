import { defineConfig } from 'astro/config';

// https://astro.build/config
// Mermaid-диаграммы рендерятся на клиенте и загружаются лениво только
// на страницах, содержащих Mermaid-блоки.
//
// SITE_URL и BASE_URL нужны для GitHub Pages:
//  - локально: site=http://localhost:4321, base=/
//  - project-pages: site=https://USERNAME.github.io, base=/REPO/
// Значения подставляются в GitHub Actions (см. .github/workflows/deploy.yml).
export default defineConfig({
  site: process.env.SITE_URL || 'http://localhost:4321',
  base: process.env.BASE_URL || '/',
  markdown: {
    syntaxHighlight: 'shiki',
    shikiConfig: {
      theme: 'github-dark-dimmed',
      wrap: true,
    },
  },
});
