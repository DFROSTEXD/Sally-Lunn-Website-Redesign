import './DeliveryInstructions.css'

function DeliveryInstructions() {
  return (
    <section className="delivery-instructions">

      <label htmlFor="deliveryInstructions">
        *Specific Delivery Instructions
      </label>

      <textarea
        id="deliveryInstructions"
        name="deliveryInstructions"
        placeholder="Enter any special delivery instructions..."
        rows="5"
      />

    </section>
  )
}

export default DeliveryInstructions