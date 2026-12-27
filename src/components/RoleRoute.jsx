import { Navigate, Outlet } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import { Loading } from './Status.jsx'

function RoleRoute({ roles }) {
    const { user, role, loading } = useAuth()

    if (loading) {
        return <Loading />
    }

    if (!user) {
        return <Navigate to="/login" replace />
    }

    if (!roles.includes(role)) {
        return (
            <section className="card">
                <h2>Access Denied</h2>
                <p>
                    This page is only for
                    {` ${roles.join(' or ')} `}accounts.
                </p>
            </section>
        )
    }

    return <Outlet />
}

export default RoleRoute