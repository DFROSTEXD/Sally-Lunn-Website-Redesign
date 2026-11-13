import PageContainer from '../components/PageContainer.jsx'
import OrderType from '../components/OrderType.jsx'
import './Catering.css'

function Catering() {
  return (
    <PageContainer maxWidth="900px" className="catering-layout">

      <section className="catering-introduction">
        <h1>Our Catering Menu</h1>

        <p>
          How would you like to receive your order?
        </p>
      </section>

      <section className="catering-form">
        <OrderType />
      </section>

    </PageContainer>
  )
}

export default Catering