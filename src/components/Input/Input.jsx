import './Input.css'

export default function Input({ icon, label, type = 'text', placeholder, value, onChange }) {
  return (
    <label className="input">
      {icon && <img src={icon} alt="" />}
      <input
        className="input__field"
        type={type}
        aria-label={label}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </label>
  )
}
