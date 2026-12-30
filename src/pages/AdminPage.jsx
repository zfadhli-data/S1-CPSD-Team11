
import { useState } from 'react'

import { useAuth } from '../hooks/useAuth.js'
import { useVendors } from '../hooks/useVendors.js'

import ShopManager from '../components/ShopManager.jsx'
import MenuManager from '../components/MenuManager.jsx'

function AdminPage() {
    const { user } = useAuth()
    const {
        vendors,
        loading,
        error,
    } = useVendors()

    const [selectedVendorId, setSelectedVendorId] = useState('')

    // Keep the selected vendor, or select the first available vendor.
    const selectedVendor =
        vendors.find((vendor) => vendor.id === selectedVendorId)
        || vendors[0]
        || null

    return (
        <section className="admin-page">

            <h2 className="section-title">
                Admin Panel
            </h2>

            <p className="muted">
                Welcome, {user?.displayName || user?.email}
            </p>

            {/* Shop Applications */}
            <section className="card admin-section">
                <h3>Shop Applications</h3>

                <p className="muted">
                    No applications waiting.
                </p>
            </section>

            {/* Vendor Monitoring */}
            <section className="admin-section">
                <h2 className="section-title">
                    Vendor Monitoring & Menu Management
                </h2>

                <p className="muted">
                    Select a vendor to manage its details and menu items.
                </p>

                <div className="card form">
                    <label htmlFor="adminVendor">
                        Select a vendor
                    </label>

                    {loading ? (
                        <p className="muted">Loading vendors...</p>
                    ) : error ? (
                        <p className="error-message" role="alert">
                            {error}
                        </p>
                    ) : vendors.length === 0 ? (
                        <p className="muted">
                            No vendors found.
                        </p>
                    ) : (
                        <select
                            id="adminVendor"
                            value={selectedVendor?.id || ''}
                            onChange={(e) =>
                                setSelectedVendorId(e.target.value)
                            }
                        >
                            {vendors.map((vendor) => (
                                <option
                                    key={vendor.id}
                                    value={vendor.id}
                                >
                                    {vendor.name}
                                </option>
                            ))}
                        </select>
                    )}
                </div>
            </section>

            {/* Selected Vendor Management */}
            {!loading && selectedVendor && (
                <>
                    <section className="admin-section">
                        <h2 className="section-title">
                            {selectedVendor.name}
                        </h2>

                        <ShopManager
                            key={selectedVendor.id}
                            shop={selectedVendor}
                        />
                    </section>

                    <section className="admin-section">
                        <MenuManager
                            shopId={selectedVendor.id}
                        />
                    </section>
                </>
            )}

        </section>
    )
}

export default AdminPage
