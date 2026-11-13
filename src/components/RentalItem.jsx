import './RentalItem.css'

function RentalItem({ item }) {
  return (
    <div className="rental-item">

      <label htmlFor={`rental-${item.id}`}>
        *{item.name} — ${item.price.toFixed(2)}
      </label>

      <input
        type="number"
        id={`rental-${item.id}`}
        name={item.name}
        min="0"
        placeholder={`Number of ${item.name.toLowerCase()}.`}
      />

    </div>
  )
}

export default RentalItem