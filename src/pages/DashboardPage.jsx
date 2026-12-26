import { useAuth } from '../hooks/useAuth.js'

function DashboardPage() {
    const { user } = useAuth()

    return (
        <section>
            <h2 className="section-title">
                Vendor Dashboard
            </h2>

            <div className="card">
                <p>
                    Welcome, {user?.displayName || user?.email}
                </p>

                <p className="muted">
                    Manage your shop and menu here.
                </p>
            </div>
        </section>
    )
}

export default DashboardPage