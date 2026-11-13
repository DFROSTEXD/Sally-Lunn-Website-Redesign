import FormField from './FormField.jsx'

function CustomerInformation() {
  return (
    <section className="customer-information">

      <FormField
        label="Business Name"
        name="businessName"
        placeholder="Enter business name"
      />

      <FormField
        label="*Your Name"
        name="customerName"
        placeholder="Enter your name"
      />

      <FormField
        label="*Phone"
        name="phone"
        type="tel"
        placeholder="Enter phone number"
      />

    </section>
  )
}

export default CustomerInformation