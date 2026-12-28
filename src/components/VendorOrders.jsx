import { useEffect, useState } from 'react'

import {
    subscribeToVendorOrders,
    updateOrderStatus,
    STATUSES,
} from '../services/orders.js'

function VendorOrders({ ownerUid }) {
    const [orders, setOrders] = useState([])
    const [error, setError] = useState('')

    useEffect(() => {
        if (!ownerUid) return

        return subscribeToVendorOrders(
            ownerUid,
            setOrders,
            (err) => setError(err.message)
        )
    }, [ownerUid])

    const activeOrders = orders.filter(
        (order) => order.status !== 'Collected'
    )

    async function handleStatus(orderId, nextStatus) {
        try {
            await updateOrderStatus(orderId, nextStatus)
        } catch (err) {
            setError(err.message)
        }
    }

    return (
        <section className="card">
            <h3>Incoming Orders ({activeOrders.length})</h3>

            {error && (
                <p className="field-error" role="alert">
                    {error}
                </p>
            )}

            {activeOrders.length === 0 && (
                <p className="muted">No incoming orders.</p>
            )}

            <ul className="cart-list">
                {activeOrders.map((order) => {
                    const nextStatus =
                        STATUSES[STATUSES.indexOf(order.status) + 1]

                    return (
                        <li key={order.id} className="cart-line">
                            <div>
                                <p className="cart-name">
                                    {order.studentName}
                                </p>

                                <p className="muted">
                                    Pickup: {order.pickupTime}
                                </p>

                                {order.items.map((item, index) => (
                                    <div key={`${item.itemId}-${index}`}>
                                        <p>
                                            {item.qty} × {item.name}
                                        </p>

                                        {item.note && (
                                            <p className="muted">
                                                Note: {item.note}
                                            </p>
                                        )}
                                    </div>
                                ))}

                                <p className="tag">{order.status}</p>
                            </div>

                            {nextStatus && (
                                <button
                                    type="button"
                                    className="btn btn-small"
                                    onClick={() =>
                                        handleStatus(order.id, nextStatus)
                                    }
                                >
                                    Mark {nextStatus}
                                </button>
                            )}
                        </li>
                    )
                })}
            </ul>
        </section>
    )
}

export default VendorOrders