
import { useRegisterSW } from 'virtual:pwa-register/react'

export default function ReloadPrompt() {
  const {
    offlineReady: [offlineReady, setOfflineReady],
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW(swUrl, registration) {
      console.log('Service Worker registered:', swUrl)
    },
  })

  const close = () => {
    setOfflineReady(false)
    setNeedRefresh(false)
  }

  if (!offlineReady && !needRefresh) return null

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '20px',
        left: '20px',
        right: '20px',
        zIndex: 9999,
        padding: '16px',
        background: '#00685e',
        color: '#ffffff',
        borderRadius: '12px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
      }}
    >
      <p>
        {offlineReady
          ? 'CampusEats is ready to work offline.'
          : 'A new version of CampusEats is available.'}
      </p>

      {needRefresh && (
        <button onClick={() => updateServiceWorker(true)}>
          Reload
        </button>
      )}

      <button onClick={close} style={{ marginLeft: '10px' }}>
        Close
      </button>
    </div>
  )
}
