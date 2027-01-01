import './Heading.css'

export default function Heading({ level = 1, children }) {
  const isValidLevel = Number.isInteger(level) && level >= 1 && level <= 6
  const Tag = isValidLevel ? `h${level}` : 'h2'

  return <Tag className="heading">{children}</Tag>
}
