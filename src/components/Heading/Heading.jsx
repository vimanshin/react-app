import './Heading.css'

export default function Heading({ level = 1, children }) {
  const Tag = level === 2 ? 'h2' : 'h1'

  return <Tag className="heading">{children}</Tag>
}
