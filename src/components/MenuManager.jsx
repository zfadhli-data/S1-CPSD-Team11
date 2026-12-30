
import { useEffect, useState } from 'react'

import {
    subscribeToShopMenu,
    addMenuItem,
    updateMenuItem,
    deleteMenuItem,
} from '../services/menu.js'

import { useOnlineStatus } from '../hooks/useOnlineStatus.js'

const EMPTY = {
    name: '',
    description: '',
    category: '',
    price: '',
    photoUrl: '',
}

function MenuManager({ shopId }) {
    const online = useOnlineStatus()

    const [menu, setMenu] = useState([])
    const [values, setValues] = useState(EMPTY)
    const [editingId, setEditingId] = useState(null)
    const [message, setMessage] = useState('')
    const [busy, setBusy] = useState(false)

    useEffect(() => {
        if (!shopId) return

        return subscribeToShopMenu(
            shopId,
            setMenu,
            (err) => setMessage(err.message)
        )
    }, [shopId])

    function handleChange(e) {
        setValues((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }))
    }

    function handleEdit(item) {
        setEditingId(item.id)

        setValues({
            name: item.name || '',
            description: item.description || '',
            category: item.category || '',
            price: String(item.price ?? ''),
            photoUrl: item.photoUrl || '',
        })

        setMessage('')
    }

    function handleCancelEdit() {
        setEditingId(null)
        setValues(EMPTY)
    }

    async function handleSubmit(e) {
        e.preventDefault()
        setMessage('')

        if (!online) {
            setMessage('You are offline. Reconnect to save menu changes.')
            return
        }

        const price = Number(values.price)

        if (
            !values.name.trim() ||
            !Number.isFinite(price) ||
            price <= 0
        ) {
            setMessage('Enter an item name and a valid price.')
            return
        }

        const itemData = {
            name: values.name.trim(),
            description: values.description.trim(),
            category: values.category.trim(),
            price,
            photoUrl: values.photoUrl.trim() || null,
        }

        setBusy(true)

        try {
            if (editingId) {
                await updateMenuItem(shopId, editingId, itemData)
                setMessage('Menu item updated successfully.')
            } else {
                await addMenuItem(shopId, itemData)
                setMessage('Menu item added successfully.')
            }

            handleCancelEdit()
        } catch (err) {
            setMessage(err.message)
        } finally {
            setBusy(false)
        }
    }

    async function handleDelete(item) {
        if (!online) {
            setMessage('You are offline. Reconnect to delete menu items.')
            return
        }

        if (!window.confirm(`Delete ${item.name}?`)) return

        setMessage('')
        setBusy(true)

        try {
            await deleteMenuItem(shopId, item.id)
            setMessage(`${item.name} deleted successfully.`)
        } catch (err) {
            setMessage(err.message)
        } finally {
            setBusy(false)
        }
    }

    async function handleAvailability(item) {
        if (!online) {
            setMessage('You are offline. Reconnect to update availability.')
            return
        }

        setMessage('')
        setBusy(true)

        try {
            await updateMenuItem(shopId, item.id, {
                available: !item.available,
            })
        } catch (err) {
            setMessage(err.message)
        } finally {
            setBusy(false)
        }
    }

    return (
        <section className="menu-manager">
            <h2 className="section-title">Manage Menu</h2>

            {!online && (
                <p className="muted" role="status">
                    You are offline. Menu changes are unavailable until you reconnect.
                </p>
            )}

            {message && (
                <p className="muted" role="status">
                    {message}
                </p>
            )}

            <div className="menu-manager-grid">

                {/* Existing menu items */}
                <div className="card">
                    <h3>Menu Items ({menu.length})</h3>

                    {menu.length === 0 && (
                        <p className="muted">
                            No menu items yet.
                        </p>
                    )}

                    <ul className="cart-list">
                        {menu.map((item) => (
                            <li
                                key={item.id}
                                className="cart-line admin-menu-item"
                            >
                                <div className="menu-item-info">
                                    <p className="cart-name">
                                        {item.name}
                                    </p>

                                    <p className="muted">
                                        RM {Number(item.price).toFixed(2)}
                                        {item.category && ` · ${item.category}`}
                                    </p>

                                    {item.description && (
                                        <p className="muted">
                                            {item.description}
                                        </p>
                                    )}
                                </div>

                                <div className="menu-item-actions">
                                    <label className="menu-available">
                                        <input
                                            type="checkbox"
                                            checked={item.available === true}
                                            disabled={!online || busy}
                                            onChange={() =>
                                                handleAvailability(item)
                                            }
                                        />
                                        Available
                                    </label>

                                    <div className="menu-action-buttons">
                                        <button
                                            type="button"
                                            className="btn btn-small"
                                            onClick={() => handleEdit(item)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            type="button"
                                            className="btn btn-small btn-danger"
                                            disabled={!online || busy}
                                            onClick={() => handleDelete(item)}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Add / Edit form */}
                <form
                    className="card form"
                    onSubmit={handleSubmit}
                >
                    <h3>
                        {editingId ? 'Edit Menu Item' : 'Add Menu Item'}
                    </h3>

                    <label htmlFor="itemName">Item Name</label>
                    <input
                        id="itemName"
                        name="name"
                        placeholder="e.g. Nasi Lemak"
                        value={values.name}
                        onChange={handleChange}
                        required
                    />

                    <label htmlFor="description">Description</label>
                    <input
                        id="description"
                        name="description"
                        placeholder="Short description"
                        value={values.description}
                        onChange={handleChange}
                    />

                    <label htmlFor="category">Category</label>
                    <input
                        id="category"
                        name="category"
                        placeholder="e.g. Rice"
                        value={values.category}
                        onChange={handleChange}
                    />

                    <label htmlFor="price">Price (RM)</label>
                    <input
                        id="price"
                        name="price"
                        type="number"
                        min="0.01"
                        step="0.01"
                        placeholder="7.50"
                        value={values.price}
                        onChange={handleChange}
                        required
                    />

                    <label htmlFor="photoUrl">Image URL (Optional)</label>
                    <input
                        id="photoUrl"
                        name="photoUrl"
                        type="url"
                        placeholder="https://example.com/food.jpg"
                        value={values.photoUrl}
                        onChange={handleChange}
                    />

                    <button
                        type="submit"
                        className="btn"
                        disabled={busy || !online}
                    >
                        {busy
                            ? 'Saving...'
                            : editingId
                                ? 'Update Item'
                                : 'Add Item'}
                    </button>

                    {editingId && (
                        <button
                            type="button"
                            className="btn btn-outline"
                            onClick={handleCancelEdit}
                        >
                            Cancel Edit
                        </button>
                    )}
                </form>

            </div>
        </section>
    )
}

export default MenuManager
