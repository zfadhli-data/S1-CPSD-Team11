import { useAuth } from '../hooks/useAuth.js'
import { useSubscription } from '../hooks/useSubscription.js'
import { subscribeToMyShop } from '../services/vendors.js'

import ShopManager from '../components/ShopManager.jsx'
import MenuManager from '../components/MenuManager.jsx'
import VendorOrders from '../components/VendorOrders.jsx'

import { Loading } from '../components/Status.jsx'

function DashboardPage() {
    const { user } = useAuth()

    const { data: shop, loading } = useSubscription(
        subscribeToMyShop,
        [user?.uid],
        null
    )

    if (loading) return <Loading />

    if (!shop) {
        return (
            <p className="muted">
                No shop assigned to your account.
            </p>
        )
    }

    return (
        <section>
            <h2 className="section-title">
                {shop.name} Dashboard
            </h2>

            {/* Shop Information */}
            <ShopManager shop={shop} />

            {/* Incoming Orders */}
            <VendorOrders ownerUid={user.uid} />

            {/* Menu Management */}
            <MenuManager shopId={shop.id} />
        </section>
    )
}

export default DashboardPage