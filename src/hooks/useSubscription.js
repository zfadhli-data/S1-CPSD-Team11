import { useEffect, useState } from 'react'

export function useSubscription(
    subscribe,
    dependencies = [],
    initialData = null
) {
    const [data, setData] = useState(initialData)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        setLoading(true)
        setError(null)

        // Do not subscribe until required values exist.
        if (dependencies.some((value) => value == null)) {
            setData(initialData)
            setLoading(false)
            return
        }

        const unsubscribe = subscribe(
            ...dependencies,
            (result) => {
                setData(result)
                setLoading(false)
            },
            (err) => {
                setError(err.message)
                setLoading(false)
            }
        )

        return () => {
            if (typeof unsubscribe === 'function') {
                unsubscribe()
            }
        }
    }, [subscribe, ...dependencies])

    return {
        data,
        loading,
        error,
    }
}