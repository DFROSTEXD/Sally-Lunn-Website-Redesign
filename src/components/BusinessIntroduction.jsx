import './BusinessIntroduction.css'

import { Link } from 'react-router'

function BusinessIntroduction() {
  return (
    <section className="business-introduction page-section">

      <p>
        Sally Lunn's Tea Shoppe and Restaurant has now been
        in business for 30 years. We are still serving up the
        best homemade pies, pastries and desserts that you
        could find anywhere in the States and our
        mouth-watering buttermilk scones — the recipe still
        a secret — are as scrumptious as ever.
      </p>

      <Link to="/menu" className="menu-button">
        View Menu
      </Link>

    </section>
  )
}

export default BusinessIntroduction