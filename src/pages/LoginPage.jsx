import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { doc, getDoc } from 'firebase/firestore'

import { db } from '../firebase.js'
import { useAuth } from '../hooks/useAuth.js'
import { useOnlineStatus } from '../hooks/useOnlineStatus.js'
import { authErrorMessage } from '../authErrors.js'

function LoginPage() {
    const { login, loginWithGoogle } = useAuth()
    const online = useOnlineStatus()
    const navigate = useNavigate()
    const location = useLocation()

    const goTo = location.state?.from

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [busy, setBusy] = useState(false)

    async function redirectByRole(user) {
        const userRef = doc(db, 'users', user.uid)
        const userSnap = await getDoc(userRef)

        const role = userSnap.exists()
            ? userSnap.data().role
            : 'student'

        let destination = '/'

        if (role === 'admin') {
            destination = '/admin'
        } else if (role === 'vendor') {
            destination = '/dashboard'
        }

        navigate(goTo || destination, { replace: true })
    }

    async function handleSubmit(event) {
        event.preventDefault()
        setError('')
        setBusy(true)

        try {
            const credential = await login(email, password)
            await redirectByRole(credential.user)
        } catch (err) {
            setError(authErrorMessage(err))
        } finally {
            setBusy(false)
        }
    }

    async function handleGoogle() {
        setError('')
        setBusy(true)

        try {
            const credential = await loginWithGoogle()
            await redirectByRole(credential.user)
        } catch (err) {
            setError(authErrorMessage(err))
        } finally {
            setBusy(false)
        }
    }

    return (
        <section className="auth-page">
            <form className="card form" onSubmit={handleSubmit}>
                <h2>Log in</h2>

                <label htmlFor="email">Email</label>
                <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <label htmlFor="password">Password</label>
                <input
                    id="password"
                    type="password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                {error && (
                    <p className="field-error" role="alert">
                        {error}
                    </p>
                )}

                {!online && (
                    <p className="field-error" role="status">
                        You need a connection to log in.
                    </p>
                )}

                <button
                    type="submit"
                    className="btn"
                    disabled={busy || !online}
                >
                    {busy ? 'Logging in…' : 'Log in'}
                </button>

                <button
                    type="button"
                    className="btn btn-outline"
                    onClick={handleGoogle}
                    disabled={busy || !online}
                >
                    Continue with Google
                </button>

                <p className="muted">
                    No account?{' '}
                    <Link to="/register" state={location.state}>
                        Register
                    </Link>
                </p>
            </form>
        </section>
    )
}

export default LoginPage