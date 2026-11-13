import RentalItem from './RentalItem.jsx'
import rentalItems from '../data/rentalItems.js'

function RentalItemList() {
  return (
    <section className="rental-item-list">

      {rentalItems.map((item) => (
        <RentalItem
          key={item.id}
          item={item}
        />
      ))}

    </section>
  )
}

export default RentalItemList