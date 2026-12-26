import { useEffect, useState } from 'react'

let savedPrompt = null

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault()
    savedPrompt = e
})

export function useInstallPrompt() {
    const [deferredPrompt, setDeferredPrompt] = useState(savedPrompt)

    useEffect(() => {
        const onBeforeInstall = (e) => {
            e.preventDefault()
            savedPrompt = e
            setDeferredPrompt(e)
        }

        const onAppInstalled = () => {
            savedPrompt = null
            setDeferredPrompt(null)
        }

        if (savedPrompt && !deferredPrompt) {
            setDeferredPrompt(savedPrompt)
        }

        window.addEventListener('beforeinstallprompt', onBeforeInstall)
        window.addEventListener('appinstalled', onAppInstalled)

        return () => {
            window.removeEventListener('beforeinstallprompt', onBeforeInstall)
            window.removeEventListener('appinstalled', onAppInstalled)
        }
    }, [deferredPrompt])

    const install = async () => {
        const promptEvent = deferredPrompt || savedPrompt
        if (!promptEvent) return
        promptEvent.prompt()
        await promptEvent.userChoice
        savedPrompt = null
        setDeferredPrompt(null)
    }

    return {
        canInstall: Boolean(deferredPrompt || savedPrompt),
        install,
    }
}