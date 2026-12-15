import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useCart } from '../hooks/useCart.js'
import CartItem from '../components/CartItem.jsx'
import CheckoutForm from '../components/CheckoutForm.jsx'
import { saveOrderNote } from '../features/order-notes/orderNoteService.js'

function CartPage() {
  const { cart, total, changeQty, removeFromCart, placeOrder } = useCart()
  const [itemNotes, setItemNotes] = useState({})
  const navigate = useNavigate()

  function handleChangeNote(itemId, value) {
    setItemNotes((prev) => ({ ...prev, [itemId]: value }))
  }

  async function handlePlaceOrder(details) {
    const linesWithNotes = cart.map((line) => ({
      ...line,
      note: (itemNotes[line.item.id] || '').trim(),
    }))

    const combinedNotes = linesWithNotes
      .filter((l) => l.note)
      .map((l) => `${l.item.name}: ${l.note}`)
      .join(' | ')

    const orderSummary = linesWithNotes.map((l) => `${l.qty}x ${l.item.name}`).join(', ')

    if (combinedNotes) {
      await saveOrderNote({ orderSummary, note: combinedNotes })
    }

    placeOrder({ ...details, lines: linesWithNotes, orderNote: combinedNotes })
    setItemNotes({})
    navigate('/orders')
  }

  if (cart.length === 0) {
    return (
      <section>
        <h2 className="section-title">Your cart</h2>
        <p className="muted">Your cart is empty. Pick something from a menu first.</p>
      </section>
    )
  }

  return (
    <section>
      <h2 className="section-title">Your cart</h2>
      <div className="cart-layout">
        <div className="card">
          <ul className="cart-list">
            {cart.map((line) => (
              <CartItem
                key={line.item.id}
                line={{ ...line, note: itemNotes[line.item.id] || '' }}
                onChangeQty={changeQty}
                onRemove={removeFromCart}
                onChangeNote={handleChangeNote}
              />
            ))}
          </ul>
          <p className="cart-total">Total: RM {total.toFixed(2)}</p>
        </div>
        <CheckoutForm onPlaceOrder={handlePlaceOrder} />
      </div>
    </section>
  )
}

export default CartPage