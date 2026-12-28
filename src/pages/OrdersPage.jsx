import { Link } from 'react-router'

import { useAuth } from '../hooks/useAuth.js'
import { useSubscription } from '../hooks/useSubscription.js'

import { subscribeToMyOrders } from '../services/orders.js'
import { Loading } from '../components/Status.jsx'

function OrdersPage() {
  const { user } = useAuth()

  const {
    data: orders,
    loading,
    error,
  } = useSubscription(
    subscribeToMyOrders,
    [user?.uid],
    []
  )

  if (loading) {
    return <Loading />
  }

  if (error) {
    return (
      <section>
        <h2 className="section-title">My orders</h2>

        <p className="field-error" role="alert">
          Could not load orders: {error}
        </p>
      </section>
    )
  }

  if (orders.length === 0) {
    return (
      <section>
        <h2 className="section-title">My orders</h2>

        <p className="muted">
          No orders yet.{' '}
          <Link to="/">Browse vendors</Link>
        </p>
      </section>
    )
  }

  return (
    <section>
      <h2 className="section-title">My orders</h2>

      <ul className="order-list">
        {orders.map((order) => (
          <li key={order.id} className="card">
            <p className="cart-name">
              {order.vendorName}
            </p>

            <p className="muted">
              Pickup {order.pickupTime}
              {' · '}
              Mahallah {order.mahallah}
            </p>

            <p className="tag">
              Status: {order.status}
            </p>

            <ul className="cart-list">
              {(order.items || []).map((item, index) => (
                <li
                  key={`${item.itemId}-${index}`}
                  className="cart-line"
                >
                  <div>
                    <p className="cart-name">
                      {item.qty} × {item.name}
                    </p>

                    {item.note && (
                      <p className="muted">
                        Note: {item.note}
                      </p>
                    )}
                  </div>

                  <p className="line-total">
                    RM {
                      (
                        Number(item.price) *
                        Number(item.qty)
                      ).toFixed(2)
                    }
                  </p>
                </li>
              ))}
            </ul>

            <p className="price">
              Total: RM {Number(order.total).toFixed(2)}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default OrdersPage