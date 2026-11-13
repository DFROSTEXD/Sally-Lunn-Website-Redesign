import FormField from './FormField.jsx'

function DeliveryAddress() {
  return (
    <section className="delivery-address">

      <h2>Delivery Address</h2>

      <FormField
        label="*Address"
        name="address"
        placeholder="Street address"
      />

      <div className="address-details">

        <FormField
          label="*City"
          name="city"
          placeholder="City"
        />

        <FormField
          label="*Province"
          name="province"
          placeholder="State or province"
        />

        <FormField
          label="*Postal Code"
          name="postalCode"
          placeholder="Postal code"
        />

      </div>

    </section>
  )
}

export default DeliveryAddress