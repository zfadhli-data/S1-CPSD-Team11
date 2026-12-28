import { useEffect, useState } from 'react'

import {
  collection,
  onSnapshot,
} from 'firebase/firestore'

import { db } from '../firebase.js'

export function useVendors() {
  const [vendors, setVendors] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    setLoading(true)
    setError(null)

    const unsubscribe = onSnapshot(
      collection(db, 'vendors'),

      (snapshot) => {
        const vendorData = snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        }))

        setVendors(vendorData)
        setLoading(false)
      },

      (err) => {
        setError(err.message)
        setLoading(false)
      }
    )

    return () => unsubscribe()
  }, [reloadKey])

  const reload = () => setReloadKey((k) => k + 1)

  return {
    vendors,
    loading,
    error,
    reload,
  }
}