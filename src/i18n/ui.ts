export const languages = {
  ru: "Русский",
  en: "English",
} as const;

export const defaultLang = "ru" as const;

export type Lang = keyof typeof languages;

export const locales = Object.keys(languages) as Lang[];

export function isLang(value: string): value is Lang {
  return value in languages;
}

type Dict = Record<string, string>;

const ui: Record<Lang, Dict> = {
  ru: {
    "site.title": "OpenSpec Туториал",
    "site.tagline": "Spec-Driven Development на практике",
    "brand.short": "OpenSpec Туториал",
    "topbar.lesson": "Урок {n}",
    "progress.label": "Ваш прогресс",
    "lesson.eyebrow": "Урок {n} из {total}",
    "nav.prev": "← Предыдущий",
    "nav.next": "Следующий →",
    "nav.finish": "🎉 Финиш",
    "nav.home": "На главную",
    "complete.btn": "Отметить урок пройденным",
    "complete.done": "✓ Урок пройден",
    "quiz.title": "✅ Проверьте себя",
    "quiz.score": "Результат: {c} из {t}",
    "quiz.perfect": "🎉 Отлично! Все {t} верны!",
    "sandbox.title": "🧪 Песочница",
    "sandbox.badge.spec": "Спека",
    "sandbox.badge.delta": "Delta-спека",
    "sandbox.reset": "↺ Сбросить",
    "sandbox.check": "Проверить",
    "sandbox.empty": "Нажмите «Проверить», чтобы увидеть результат.",
    "sandbox.editor": "Редактор",
    "theme.label": "Тема",
    "menu.aria": "Меню",
    "theme.aria": "Сменить тему",
    "lang.aria": "Сменить язык",
    "landing.badge": "Интерактивный курс · {n} уроков",
    "landing.subtitle":
      "Научитесь сначала договориваться, что строить — и только потом строить. Пошаговые мини-уроки, песочница спек, викторины и схемы. Никакого водопада.",
    "landing.cta.start": "Начать первый урок →",
    "landing.cta.site": "Официальный сайт ↗",
    "feature.specs.title": "Спеки",
    "feature.specs.desc": "Источник истины: требования и сценарии GIVEN/WHEN/THEN.",
    "feature.delta.title": "Delta-спеки",
    "feature.delta.desc": "ADDED / MODIFIED / REMOVED — для существующих проектов.",
    "feature.workflow.title": "Workflow OPSX",
    "feature.workflow.desc": "explore → propose → apply → archive. Полный цикл.",
    "feature.sandbox.title": "Песочница",
    "feature.sandbox.desc": "Пишите спеки прямо в браузере и проверяйте структуру.",
    "landing.title.pre": "OpenSpec и",
  },
  en: {
    "site.title": "OpenSpec Tutorial",
    "site.tagline": "Spec-Driven Development in practice",
    "brand.short": "OpenSpec Tutorial",
    "topbar.lesson": "Lesson {n}",
    "progress.label": "Your progress",
    "lesson.eyebrow": "Lesson {n} of {total}",
    "nav.prev": "← Previous",
    "nav.next": "Next →",
    "nav.finish": "🎉 The end",
    "nav.home": "Home",
    "complete.btn": "Mark lesson complete",
    "complete.done": "✓ Lesson completed",
    "quiz.title": "✅ Check yourself",
    "quiz.score": "Score: {c} of {t}",
    "quiz.perfect": "🎉 Great! All {t} correct!",
    "sandbox.title": "🧪 Sandbox",
    "sandbox.badge.spec": "Spec",
    "sandbox.badge.delta": "Delta spec",
    "sandbox.reset": "↺ Reset",
    "sandbox.check": "Check",
    "sandbox.empty": "Click “Check” to see the result.",
    "sandbox.editor": "Editor",
    "theme.label": "Theme",
    "menu.aria": "Menu",
    "theme.aria": "Toggle theme",
    "lang.aria": "Switch language",
    "landing.badge": "Interactive course · {n} lessons",
    "landing.subtitle":
      "Learn to agree on what to build before you build it. Step-by-step mini-lessons, a spec sandbox, quizzes and diagrams. No waterfall.",
    "landing.cta.start": "Start the first lesson →",
    "landing.cta.site": "Official website ↗",
    "feature.specs.title": "Specs",
    "feature.specs.desc": "Source of truth: requirements and GIVEN/WHEN/THEN scenarios.",
    "feature.delta.title": "Delta specs",
    "feature.delta.desc": "ADDED / MODIFIED / REMOVED — for existing projects.",
    "feature.workflow.title": "OPSX Workflow",
    "feature.workflow.desc": "explore → propose → apply → archive. The full cycle.",
    "feature.sandbox.title": "Sandbox",
    "feature.sandbox.desc": "Write specs right in the browser and validate the structure.",
    "landing.title.pre": "OpenSpec &",
  },
};

export function t(lang: Lang, key: string, params?: Record<string, string | number>): string {
  const raw = ui[lang]?.[key] ?? ui[defaultLang][key] ?? key;
  if (!params) return raw;
  return raw.replace(/\{(\w+)\}/g, (_, k) => String(params[k] ?? `{${k}}`));
}

export function localizedPath(lang: Lang, path: string): string {
  const base = import.meta.env.BASE_URL;
  const clean = path.replace(/^\/+/, "");
  return `${base}${lang}/${clean}`;
}
