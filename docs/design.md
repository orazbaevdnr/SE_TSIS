# T3. Дизайн и UML (Checkpoint #02)

## 1. Карта сайта (Sitemap)
- `/` (`index.html`) — Главная: краткое представление, навыки, быстрые ссылки
- `/pages/education.html` — Образование (KBTU, SITE, Information Systems 2025–2029, школа) и опыт работы
- `/pages/subjects.html` — Пройденные предметы и академический фокус
- `/pages/projects.html` — Проекты (Student Marketplace, Telegram bots, Social Policy) и хобби/достижения
- `/pages/plans.html` — Планы на учёбу и карьеру (стажировка, AI, full-stack)
- `/pages/contact.html` — Контакты (Email, LinkedIn, GitHub, форма обратной связи) и Privacy Statement

## 2. Low-Fidelity Wireframes

### Десктоп (1440px)
```text
+------------------------------------------------------------------+
| [Daniyar Orazbaev]     Nav: Home | Edu | Subj | Proj | Plan | Cont | [KK|RU|EN] |
+------------------------------------------------------------------+
|                                                                  |
|  Hero Section:                                                   |
|  Title + Subtitle (Junior Developer · KBTU Information Systems)  |
|  [View Projects]  [Contact Me]                                   |
|                                                                  |
+------------------------------------------------------------------+
|  Highlights / Skills Grid (3 columns)                            |
|  [Languages & Frontend]   [Backend & Services]   [Tools & CS]    |
+------------------------------------------------------------------+
|  Footer: © 2026 Daniyar Orazbaev · Privacy Statement · Links     |
+------------------------------------------------------------------+
```

### Мобильная версия (375px)
```text
+-------------------------------+
| [D. Orazbaev]  [KK|RU|EN] [☰] |
+-------------------------------+
| Hero Section:                 |
| Title                         |
| Subtitle                      |
| [View Projects]               |
| [Contact Me]                  |
+-------------------------------+
| Highlights (1 column):        |
| [Languages & Frontend]        |
| [Backend & Services]          |
| [Tools & CS]                  |
+-------------------------------+
| Footer                        |
+-------------------------------+
```

## 3. Архитектура и механизм переключения языка
- **Архитектура:** Статический сайт (HTML5 + CSS3 + Vanilla JS) с разделением контента и представления. Все тексты вынесены в `i18n/kk.json`, `i18n/ru.json`, `i18n/en.json`.
- **Диаграмма компонентов:** [architecture.mmd](diagrams/architecture.mmd)
- **Диаграмма последовательности (i18n):** [i18n-sequence.mmd](diagrams/i18n-sequence.mmd)
- **Механизм i18n:** При загрузке страницы `main.js` читает `localStorage.getItem('lang')` (по умолчанию `en` или `ru`), загружает соответствующий JSON, обновляет атрибуты `lang` у `<html>`, `<title>`, `<meta name="description">`, все элементы с `data-i18n` и `data-i18n-placeholder`. Пользователь остаётся на той же странице.

## 4. Дизайн-решения и компромиссы
1. **Статический HTML + JSON-переводы vs PHP на сервере:**
   - *Выбор:* Статический HTML + JSON.
   - *Плюсы:* Мгновенная работа локально и на любом статическом хостинге, простота отладки, нет серверных уязвимостей.
   - *Минусы:* Требуется JS для динамической подстановки текста (при отключённом JS отображается базовый fallback).
2. **Чистый CSS (Mobile-first) vs CSS-фреймворк (Tailwind/Bootstrap):**
   - *Выбор:* Чистый CSS с CSS-переменными (`:root`).
   - *Плюсы:* Нулевой размер зависимостей, быстрая загрузка на InfinityFree, полный контроль над доступностью и отступами, соответствие `AGENTS.md`.
   - *Минусы:* Чуть больше ручного кода для сетки, чем в утилитарных фреймворках.

## 5. Заимствованные компоненты и лицензии
- Сторонние JS/CSS-библиотеки не используются.
- Иконки: встроенные SVG (собственная разметка, MIT).
