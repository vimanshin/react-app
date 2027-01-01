# Поиск фильмов · ДЗ №1 «Компоненты»

Учебный проект на React и JavaScript. На примере экрана «Не найдено» показаны три компонента из [макета в Figma](https://www.figma.com/design/LvWta5YQsTHl1bRiR1CIlt/React-3?node-id=0-1&m=dev).

[Задание PurpleSchool, урок 3.18](https://app.purpleschool.ru/courses/15/sections/211/lessons/1596) — сверстать и стилизовать компоненты. Экран статический: поле ввода, обработка нажатия и поиск фильмов в это задание не входят.

## Компоненты

Тексты задаются в [App.jsx](src/App.jsx) и передаются через `children`. Стили каждого компонента лежат рядом с его JSX-файлом.

| Компонент | Как используется |
| --- | --- |
| [Heading](src/components/Heading/Heading.jsx) | `level` принимает целое число от 1 до 6: например, `level={3}` выводит `h3`. Без `level` выводится `h1`, при некорректном значении — `h2`. |
| [Paragraph](src/components/Paragraph/Paragraph.jsx) | Обычный текст — 16 px, при `size="large"` — 20 px. |
| [Button](src/components/Button/Button.jsx) | Кнопка «Искать» с `type="button"`, без обработчика. |

[App.css](src/App.css) задаёт расположение блоков, [index.css](src/index.css) — фон и шрифты. Poppins используется для латиницы, Open Sans — для кириллицы. Шрифты загружаются локально.

## Запуск

Из корня проекта в терминале WebStorm:

1. При первой установке — `pnpm install --frozen-lockfile`.
2. Для разработки — `pnpm run dev`.
3. Открой [localhost:5173](http://localhost:5173/) или адрес из строки `Local`, если порт занят.

## Проверка

- `pnpm run lint` — проверить код с помощью ESLint.
- `pnpm run build` — собрать проект в `dist/`.
- `pnpm run preview` — открыть локальный сервер для собранной версии.

Чтобы проверить работу пропса, убери `size="large"` у второго `Paragraph` в `App.jsx`. Текст подсказки станет таким же по размеру, как описание под заголовком «Поиск».
