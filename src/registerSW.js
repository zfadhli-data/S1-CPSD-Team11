export function registerSW() {
    if ('serviceWorker' in navigator && import.meta.env.PROD) {
        window.addEventListener('load', () => {
            navigator.serviceWorker
                .register('/sw.js')
                .then((reg) => console.log('[SW] Registered, scope:', reg.scope))
                .catch((err) => console.error('[SW] Registration failed:', err))
        })
    }
}