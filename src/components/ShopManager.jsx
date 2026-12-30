
import { useState } from 'react'
import { updateShop } from '../services/vendors.js'
import { useOnlineStatus } from '../hooks/useOnlineStatus.js'

function ShopManager({ shop }) {
    const online = useOnlineStatus()

    const [values, setValues] = useState({
        name: shop.name || '',
        location: shop.location || '',
        openHours: shop.openHours || '',
        isOpen: shop.isOpen ?? false,
    })

    const [message, setMessage] = useState('')
    const [busy, setBusy] = useState(false)

    function handleChange(e) {
        const { name, value, type, checked } = e.target

        setValues((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }))
    }

    async function handleSubmit(e) {
        e.preventDefault()
        setMessage('')

        if (!online) {
            setMessage('You are offline. Please reconnect to update shop information.')
            return
        }

        if (
            !values.name.trim() ||
            !values.location.trim() ||
            !values.openHours.trim()
        ) {
            setMessage('Please complete all fields.')
            return
        }

        setBusy(true)

        try {
            await updateShop(shop.id, {
                name: values.name.trim(),
                location: values.location.trim(),
                openHours: values.openHours.trim(),
                isOpen: values.isOpen,
            })

            setMessage('Shop information updated.')
        } catch (err) {
            setMessage(err.message)
        } finally {
            setBusy(false)
        }
    }

    return (
        <form className="card form" onSubmit={handleSubmit}>
            <h3>Shop Information</h3>

            <label htmlFor="shopName">Shop Name</label>
            <input
                id="shopName"
                name="name"
                value={values.name}
                onChange={handleChange}
                required
            />

            <label htmlFor="shopLocation">Location</label>
            <input
                id="shopLocation"
                name="location"
                value={values.location}
                onChange={handleChange}
                required
            />

            <label htmlFor="shopHours">Opening Hours</label>
            <input
                id="shopHours"
                name="openHours"
                placeholder="09:00 - 18:00"
                value={values.openHours}
                onChange={handleChange}
                required
            />

            <label>
                <input
                    type="checkbox"
                    name="isOpen"
                    checked={values.isOpen}
                    onChange={handleChange}
                />
                Open Now
            </label>

            {!online && (
                <p role="status" className="muted">
                    You are offline. Reconnect to save shop changes.
                </p>
            )}

            {message && (
                <p role="status" className="muted">
                    {message}
                </p>
            )}

            <button
                type="submit"
                className="btn"
                disabled={busy || !online}
            >
                {busy ? 'Saving...' : 'Save Changes'}
            </button>
        </form>
    )
}

export default ShopManager
