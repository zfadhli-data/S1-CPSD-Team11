import { useAuth } from '../hooks/useAuth.js'

function AdminPage() {
    const { user } = useAuth()

    return (
        <section>
            <h2 className="section-title">
                Admin Panel
            </h2>

            <div className="card">
                <p>
                    Welcome, {user?.displayName || user?.email}
                </p>

                <p className="muted">
                    Manage users and vendors here.
                </p>
            </div>
        </section>
    )
}

export default AdminPage