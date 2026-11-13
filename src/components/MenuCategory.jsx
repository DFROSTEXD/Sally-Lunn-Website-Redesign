import './MenuCategory.css'
import MenuItemCard from './MenuItemCard.jsx'

function MenuCategory({ title, items }) {
  return (
    <section className="menu-category">

      <h2>{title}</h2>

      <div className="menu-item-grid">
        {items.map((item) => (
          <MenuItemCard
            key={item.id}
            item={item}
          />
        ))}
      </div>

    </section>
  )
}

export default MenuCategory