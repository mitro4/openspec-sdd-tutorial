# OpenSpec Туториал

Интерактивный пошаговый веб-курс по **OpenSpec** и **Spec-Driven Development (SDD)**.
12 мини-уроков на русском языке с песочницей спек, викторинами, схемами и
отслеживанием прогресса.

## Запуск

Нужен [Node.js](https://nodejs.org) 20.19.0 или новее.

```bash
npm install        # установить зависимости
npm run dev        # запустить дев-сервер (http://localhost:4321)
```

Другие команды:

```bash
npm run build      # собрать статический сайт в dist/
npm run preview    # посмотреть собранную версию
```

## Что внутри

- **12 уроков** — от «Зачем нужен SDD» до «Итоги и лучшие практики»
- **🧪 Песочница спек** — пишите spec/delta прямо в браузере, проверка структуры (уроки 4, 6, 8)
- **✅ Викторины** — вопросы с мгновенной проверкой в конце каждого урока
- **📊 Прогресс** — запоминается в `localStorage`, виден в боковом меню
- **🎨 Схемы Mermaid** — жизненный цикл, delta-операции, mindmap
- **🌗 Тёмная/светлая тема** — переключатель + авто по системной

## Структура проекта

```
src/
├── content/
│   ├── config.ts              # схема коллекции уроков (frontmatter)
│   └── lessons/01…12*.md      # контент уроков в Markdown
├── components/
│   ├── Quiz.astro             # викторина (vanilla TS island)
│   ├── SpecSandbox.astro      # редактор спеки с валидацией
│   ├── Sidebar.astro          # меню + прогресс
│   ├── LessonNav.astro        # навигация назад/вперёд
├── layouts/Tutorial.astro     # каркас: head, тема, прогресс, mermaid
├── pages/
│   ├── index.astro            # стартовая страница
│   └── lessons/[slug].astro   # страница урока
└── styles/global.css          # стили + темы
```

## Как добавить/изменить урок

Уроки — обычные Markdown-файлы в `src/content/lessons/`. В frontmatter:

- `order` — порядковый номер
- `title`, `description`, `duration`, `icon` — метаданные
- `quiz:` — массив вопросов `{ question, options[], correctIndex, explanation }`
- `sandbox:` — `{ mode: "spec"|"delta", starter: "…" }` для песочницы

Контент пишется в теле файла. Викторина и песочница автоматически появятся
после основного текста, если заданы в frontmatter.

## Об OpenSpec

OpenSpec — open-source фреймворк для Spec-Driven Development от компании Fission.
Помогает договориться с ИИ-ассистентом, **что** строить, **до** написания кода.

- 🌐 https://openspec.dev
- 💻 https://github.com/Fission-AI/OpenSpec
- 📦 `npm install -g @fission-ai/openspec@latest`

> Примечание: OpenSpec — это **не** OpenCode (отдельный ИИ-агент). OpenSpec
> работает **с** любым ИИ-ассистентом, включая OpenCode.

## Публикация на GitHub Pages (бесплатное демо)

Проект уже настроен для деплоя через GitHub Actions (воркфлоу в
`.github/workflows/deploy.yml`). Демо будет доступно бесплатно по адресу
`https://USERNAME.github.io/openspec-tutorial/`.

### Шаги первого деплоя

1. Создайте репозиторий на GitHub (например, `openspec-tutorial`) и запушьте
   ветку `develop`:
   ```bash
   git remote add origin git@github.com:USERNAME/openspec-tutorial.git
   git push -u origin develop
   ```
2. На GitHub откройте **Settings → Pages** и в разделе **Build and deployment →
   Source** выберите **GitHub Actions**.
3. Воркфлоу запустится автоматически при пуше в `develop`/`main`. Готовый сайт
   появится по ссылке из вклада **Actions**.

### Как работает base-путь

Для project-pages сайт лежит на поддомене (`/openspec-tutorial/`), поэтому
`astro.config.mjs` берёт `SITE_URL` и `BASE_URL` из переменных окружения.
Воркфлоу сам вычисляет их из имени репозитория (учитывает и user-pages
`USERNAME.github.io`, и project-pages). Локально (`npm run dev`) используется
корень `/`.

---

Сделано на [Astro](https://astro.build).
