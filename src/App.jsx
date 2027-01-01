import Heading from './components/Heading/Heading.jsx'
import Layout from './components/Layout/Layout.jsx'
import Paragraph from './components/Paragraph/Paragraph.jsx'
import Search from './components/Search/Search.jsx'
import './App.css'

export default function App() {
  return (
    <Layout>
      <div className="search-page">
        <div className="search-page__intro">
          <Heading>Поиск</Heading>
          <Paragraph>
            Введите название фильма, сериала или мультфильма для поиска и добавления в избранное.
          </Paragraph>
        </div>
        <Search />
      </div>
    </Layout>
  )
}
