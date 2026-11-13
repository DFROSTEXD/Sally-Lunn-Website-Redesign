import './FormField.css'

function FormField({ label, name, placeholder, type = 'text' }) {
  return (
    <div className="form-field">
      <label htmlFor={name}>
        {label}
      </label>

      <input
        type={type}
        id={name}
        name={name}
        placeholder={placeholder}
      />
    </div>
  )
}

export default FormField