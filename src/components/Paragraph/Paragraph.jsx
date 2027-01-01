import './Paragraph.css'

export default function Paragraph({ size = 'regular', children }) {
  const className = size === 'large' ? 'paragraph paragraph--large' : 'paragraph'

  return <p className={className}>{children}</p>
}
