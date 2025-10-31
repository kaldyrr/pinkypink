# Ultra Pink Visual — React + Vite + TypeScript

Современный демо‑сайт с акцентом на «ультра‑красивый» визуал: розовая неоновая эстетика, много плавных анимаций, 3D‑hero, параллакс, micro‑interactions, стекло и сияние. Стек — Vite, React, TypeScript, Tailwind, Framer Motion, React Three Fiber, Drei, Lenis.

## Запуск

- Установка: `npm i`
- Dev‑сервер: `npm run dev` → откроется на `http://localhost:3035` (строгий порт)
- Сборка: `npm run build`
- Preview: `npm run preview` (порт 3035)
- Линт: `npm run lint`
- Формат: `npm run format`

## Стек и пакеты

- Vite + React + TypeScript (`@vitejs/plugin-react`)
- Tailwind CSS + PostCSS + Autoprefixer
- UI: shadcn‑style компоненты (`Button`, `Card`, `Dialog`), `lucide-react`
- Анимации: `framer-motion`, smooth scroll — `lenis`
- 3D: `@react-three/fiber`, `@react-three/drei`, bloom — `@react-three/postprocessing`
- SEO/Meta: `react-helmet-async`
- Валидация: `zod`, Запросы: `axios` (примеров нет, пакет установлен)
- Шрифты: `@fontsource-variable/inter` (локально, `font-display: swap`)

## Конфигурация

- `vite.config.ts`: `server.port = 3035`, `strictPort = true`, алиас `@/* → ./src/*`
- `tailwind.config.ts`: тема (pink/gray), стекло/тени, container padding
- `tsconfig.json`: `strict`, алиас пути `@/*`
- Скрипты `package.json`:
  - `dev`: `vite`
  - `build`: `tsc -b && vite build`
  - `preview`: `vite preview --port 3035`
  - `lint`: `eslint "src/**/*.{ts,tsx}"`
  - `format`: `prettier --write .`

## Структура

- `src/assets` — логотип и заглушки (`noise.png`, `spark.svg`)
- `src/components` — Navbar, Footer, Section, GlitchTitle, GradientButton, GlowCard, ParticlesCanvas, ParallaxLayer; `components/ui/*` (Button, Card, Dialog)
- `src/features` — hero (3D‑сцена), showcase (галерея), pricing (тарифы), about (таймлайн), contact (форма + Dialog)
- `src/pages` — `Home`, `NotFound`
- `src/providers` — `HelmetProvider`, `ThemeProvider` (Lenis + dark)
- `src/lib` — `cn`, `animations`
- `index.html`, `main.tsx`, `App.tsx`, `index.css`

## Дизайн/токены

- Цвета: насыщенный розовый (`#ff2d83`, `#ff4fad`) + тёмно‑серый фон (`#0f0f12`)
- Тени: soft/glow/glass; радиусы 20–24px
- Градиенты: розовый→фуксия; стекло: `bg-white/5 + backdrop-blur-xl`

## Реализация WOW‑эффектов

- Glitch/Neon заголовок (покомпонентная анимация букв)
- 3D‑hero: полупрозрачный icosahedron, bloom, Float, параллакс
- Hover‑tilt карточки с розовым свечением по границам
- Плавный скролл Lenis, reveal + stagger через Framer Motion
- Кнопки: магнитный hover, всплеск частиц

## Доступность/SEO

- Видимые фокус‑кольца, aria‑метки, клавиатурная навигация
- Структура заголовков h1–h3; мета‑теги через `react-helmet-async`
- `prefers-reduced-motion`: снижает интенсивность эффектов/скролла

## Производительность

- 3D отключается на мобильных и при reduce‑motion
- Секции ниже фолда грузятся лениво (`React.lazy + Suspense`)

## Acceptance Criteria

- Dev‑сервер доступен на `http://localhost:3035`
- Главная загружается < 2.5s на средних машинах; idle ~60 FPS
- Единая розово‑тёмная тема и типографика
- Видимые эффекты: glitch‑заголовок, 3D‑hero с розовым свечением, hover‑tilt карточек, плавный скролл + stagger‑reveal, glow‑кнопки с магнитным hover
- Доступность: tab‑навигация, фокусы, `prefers-reduced-motion`
- Типобезопасный код, линт проходит
- README с командами и описанием

## Полезно

- Шрифт Inter Variable подключается через пакет `@fontsource-variable/inter`. Можно заменить на локальные файлы `.woff2`, подключив их в `src/index.css` через `@font-face`.

