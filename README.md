# Поиск фильмов · ДЗ №2 «События и состояние»

Учебный проект на React и JavaScript. [Задание PurpleSchool, урок 4.15](https://app.purpleschool.ru/courses/15/sections/212/lessons/1609) — собрать шапку и строку поиска по [макету в Figma](https://www.figma.com/design/LvWta5YQsTHl1bRiR1CIlt/React-3?node-id=1-1121&m=dev) и обработать нажатие кнопки.

Поиск учебный: API не подключён. Любой непустой запрос показывает экран «Ничего не найдено». Число фильмов в шапке взято из макета. «Мои фильмы» и «Войти» пока ведут к пояснениям на той же странице.

## Компоненты

[App.jsx](src/App.jsx) собирает страницу из компонентов. Стили каждого компонента лежат рядом с его JSX-файлом.

| Компонент | Как используется |
| --- | --- |
| [Heading](src/components/Heading/Heading.jsx) | `level` принимает целое число от 1 до 6: например, `level={3}` выводит `h3`. Без `level` выводится `h1`, при некорректном значении — `h2`. |
| [Paragraph](src/components/Paragraph/Paragraph.jsx) | Обычный текст — 16 px, при `size="large"` — 20 px. |
| [Layout](src/components/Layout/Layout.jsx) | Выводит шапку с меню и передаёт содержимое страницы в `main` через `children`. |
| [Search](src/components/Search/Search.jsx) | Хранит строку `query` и флаг отправки `submitted` в `useState`. При изменении текста сбрасывает результат. |
| [Input](src/components/Input/Input.jsx) | Управляемое поле: получает `value` и `onChange`, поддерживает подсказку и необязательную иконку. |
| [Button](src/components/Button/Button.jsx) | По умолчанию `type="button"`. В `Search` используется `type="submit"`: клик по кнопке и Enter в поле запускают `handleSearch` через `onSubmit` формы. |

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

Введи «Дюна» и нажми «Искать». После появления сообщения измени запрос — сообщение исчезнет. Нажми Enter: результат вернётся без перезагрузки. Очисти поле и нажми «Искать»: вместо результата появится подсказка.
