
// Feature: Shop Search · owner 2410829
// Allows students to search shops, locations and menu items.

import { useEffect, useState } from 'react'
import {
  addDoc,
  collection,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
} from 'firebase/firestore'
import { db } from '../../firebase.js'

export function useSearchHistory(user) {
  const [history, setHistory] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    if (!user) {
      setHistory([])
      setError('')
      return
    }

    const historyRef = collection(
      db,
      'users',
      user.uid,
      'searchHistory'
    )

    const historyQuery = query(
      historyRef,
      orderBy('createdAt', 'desc'),
      limit(5)
    )

    const unsubscribe = onSnapshot(
      historyQuery,
      (snapshot) => {
        setHistory(
          snapshot.docs.map((document) => ({
            id: document.id,
            ...document.data(),
          }))
        )
        setError('')
      },
      (err) => {
        console.error('Search history error:', err)
        setError('Unable to load search history.')
      }
    )

    return unsubscribe
  }, [user])

  async function saveSearch(searchTerm, matchedVendors = []) {
    if (!user || !searchTerm.trim()) return

    const cleanQuery = searchTerm.trim()

    // Save personal search history
    try {
      const historyRef = collection(
        db,
        'users',
        user.uid,
        'searchHistory'
      )

      await addDoc(historyRef, {
        query: cleanQuery,
        createdAt: serverTimestamp(),
      })
    } catch (err) {
      console.error('Unable to save search history:', err)
      setError('Unable to save search history.')
      return
    }

    // Save a search event for each matching shop
    if (matchedVendors.length > 0) {
      try {
        const eventRef = collection(db, 'searchEvents')

        await Promise.all(
          matchedVendors
            .filter((vendor) => vendor.id)
            .map((vendor) =>
              addDoc(eventRef, {
                shopId: vendor.id,
                query: cleanQuery,
                createdAt: serverTimestamp(),
              })
            )
        )
      } catch (err) {
        console.error('Unable to save shop search events:', err)
        setError('Search history saved, but shop search events could not be saved.')
        return
      }
    }

    setError('')
  }

  return { history, error, saveSearch }
}
