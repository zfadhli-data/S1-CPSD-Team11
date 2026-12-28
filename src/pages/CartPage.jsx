import { useState } from 'react'
import { useNavigate } from 'react-router'

import { useCart } from '../hooks/useCart.js'
import { useAuth } from '../hooks/useAuth.js'

import CartItem from '../components/CartItem.jsx'
import CheckoutForm from '../components/CheckoutForm.jsx'

import { placeOrders } from '../services/orders.js'

function CartPage() {
  const {
    cart,
    total,
    changeQty,
    removeFromCart,
    clearCart,
  } = useCart()

  const { user } = useAuth()
  const navigate = useNavigate()

  const [itemNotes, setItemNotes] = useState({})
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  function handleChangeNote(itemId, value) {
    setItemNotes((prev) => ({
      ...prev,
      [itemId]: value,
    }))
  }

  async function handlePlaceOrder(details) {
    if (busy) return

    setError('')
    setBusy(true)

    const linesWithNotes = cart.map((line) => ({
      ...line,
      note: itemNotes[line.item.id] ?? line.note ?? '',
    }))

    try {
      if (!user) {
        throw new Error('Please log in before checkout.')
      }

      await placeOrders(user, linesWithNotes, details)

      // Safely clear the cart even if useCart doesn't expose clearCart
      if (typeof clearCart === 'function') {
        clearCart()
      } else {
        cart.forEach((line) => removeFromCart(line.item.id))
      }

      navigate('/orders')
    } catch (err) {
      setError(`Could not place order: ${err.message}`)
    } finally {
      setBusy(false)
    }
  }

  if (cart.length === 0) {
    return (
      <section>
        <h2 className="section-title">
          Your cart
        </h2>

        <p className="muted">
          Your cart is empty. Pick something
          from a menu first.
        </p>
      </section>
    )
  }

  return (
    <section>
      <h2 className="section-title">
        Your cart
      </h2>

      {error && (
        <p className="field-error" role="alert">
          {error}
        </p>
      )}

      <div className="cart-layout">
        <div className="card">
          <ul className="cart-list">
            {cart.map((line) => (
              <CartItem
                key={line.item.id}
                line={{
                  ...line,
                  note:
                    itemNotes[line.item.id] ??
                    line.note ??
                    '',
                }}
                onChangeQty={changeQty}
                onRemove={removeFromCart}
                onChangeNote={handleChangeNote}
              />
            ))}
          </ul>

          <p className="cart-total">
            Total: RM {total.toFixed(2)}
          </p>
        </div>

        <div>
          <CheckoutForm
            onPlaceOrder={handlePlaceOrder}
          />

          {busy && (
            <p className="muted" role="status">
              Placing your order...
            </p>
          )}
        </div>
      </div>
    </section>
  )
}

export default CartPage