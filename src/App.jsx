import Heading from './components/Heading/Heading.jsx'
import Button from './components/Button/Button.jsx'
import Paragraph from './components/Paragraph/Paragraph.jsx'
import './App.css'

export default function App() {
  return (
    <main className="search">
      <div className="search__intro">
        <Heading>Поиск</Heading>
        <Paragraph>
          Введите название фильма, сериала или мультфильма для поиска и добавления в избранное.
        </Paragraph>
        <Button>Искать</Button>
      </div>

      <section className="search__empty">
        <Heading level={2}>Упс... Ничего не найдено</Heading>
        <Paragraph size="large">
          Попробуйте изменить запрос или ввести более точное название фильма
        </Paragraph>
      </section>
    </main>
  )
}
