import { defineConfig } from 'astro/config';

// https://astro.build/config
// Mermaid-диаграммы рендерятся на клиенте (см. src/scripts/mermaid.ts),
// чтобы избежать тяжёлых browser-зависимостей при сборке.
export default defineConfig({
  markdown: {
    syntaxHighlight: 'shiki',
    shikiConfig: {
      theme: 'github-dark-dimmed',
      wrap: true,
    },
  },
});
