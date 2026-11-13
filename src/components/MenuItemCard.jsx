
import './MenuItemCard.css'

function MenuItemCard({ item }) {
  return (
    <article className="menu-item-card">

      <img
        src={item.image}
        alt={item.name}
      />

      <h3>{item.name}</h3>

      <p>{item.price}</p>

    </article>
  )
}

export default MenuItemCard