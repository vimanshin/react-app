import { useState } from 'react'
import searchIcon from '../../assets/search.svg'
import Button from '../Button/Button.jsx'
import Heading from '../Heading/Heading.jsx'
import Input from '../Input/Input.jsx'
import Paragraph from '../Paragraph/Paragraph.jsx'
import './Search.css'

export default function Search() {
  const [query, setQuery] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleChange(event) {
    setQuery(event.target.value)
    setSubmitted(false)
  }

  function handleSearch(event) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <form className="search" role="search" onSubmit={handleSearch}>
        <Input
          type="search"
          label="Название фильма, сериала или мультфильма"
          placeholder="Введите название"
          icon={searchIcon}
          value={query}
          onChange={handleChange}
        />
        <Button onClick={handleSearch}>Искать</Button>
      </form>
      <div role="status">
        {submitted && !query.trim() && (
          <p className="search__hint">Введите название для поиска.</p>
        )}
        {submitted && query.trim() && (
          <div className="search__empty">
            <Heading level={2}>Упс... Ничего не найдено</Heading>
            <Paragraph size="large">
              Попробуйте изменить запрос или ввести более точное название фильма
            </Paragraph>
          </div>
        )}
      </div>
    </>
  )
}
