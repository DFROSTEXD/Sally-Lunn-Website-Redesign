import { useState } from 'react'
import './OrderType.css'
import CustomerInformation from './CustomerInformation.jsx'
import DeliveryAddress from './DeliveryAddress.jsx'
import DeliveryInstructions from './DeliveryInstructions.jsx'
import StorePickup from './StorePickup.jsx'

function OrderType() {

    const [selectedOrder, setSelectedOrder] = useState('')

  return (
    <section className="order-type">

        <div className="order-options">

            <button type="button" onClick={() => setSelectedOrder('delivery')} className={selectedOrder === 'delivery' ? 'selected' : ''}>
                Delivery
            </button>

            <button type="button" onClick={() => setSelectedOrder('pickup')} className={selectedOrder === 'pickup' ? 'selected' : ''}>
                Store Pick Up
            </button>

        </div>

        {selectedOrder === 'delivery' && (
            <div className="delivery-form-sections">
                <CustomerInformation />
                <DeliveryAddress />
                <DeliveryInstructions />

                <button type="submit" className="order-submit">
                    Order
                </button>
            </div>
        )}

        {selectedOrder === 'pickup' && <StorePickup />}

    </section>

  )
}

export default OrderType