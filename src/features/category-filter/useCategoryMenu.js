
import { useEffect, useMemo, useState } from 'react'

import {
  collection,
  onSnapshot,
  query,
  where,
} from 'firebase/firestore'

import { db } from '../../firebase.js'
import { ALL_CATEGORIES } from './useCategoryFilter.js'

export function useCategoryMenu(vendorId, selectedCategory) {
  const [allItems, setAllItems] = useState([])
  const [filteredItems, setFilteredItems] = useState([])

  const [allLoading, setAllLoading] = useState(true)
  const [filteredLoading, setFilteredLoading] = useState(false)

  const [allFromCache, setAllFromCache] = useState(false)
  const [filteredFromCache, setFilteredFromCache] = useState(false)

  const [allError, setAllError] = useState('')
  const [filteredError, setFilteredError] = useState('')

  // Listen to the complete menu to discover actual category names.
  useEffect(() => {
    if (!vendorId) {
      setAllItems([])
      setAllLoading(false)
      return
    }

    setAllLoading(true)
    setAllError('')

    const menuRef = collection(db, 'vendors', vendorId, 'menu')

    const unsubscribe = onSnapshot(
      menuRef,
      { includeMetadataChanges: true },
      (snapshot) => {
        const items = snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data(),
          pending: d.metadata.hasPendingWrites,
        }))

        setAllItems(items)
        setAllFromCache(snapshot.metadata.fromCache)
        setAllLoading(false)
      },
      (err) => {
        setAllError(err.message)
        setAllLoading(false)
      }
    )

    return unsubscribe
  }, [vendorId])

  // Query only the selected category.
  useEffect(() => {
    if (!vendorId || selectedCategory === ALL_CATEGORIES) {
      setFilteredItems([])
      setFilteredLoading(false)
      setFilteredError('')
      return
    }

    setFilteredLoading(true)
    setFilteredError('')

    const menuRef = collection(db, 'vendors', vendorId, 'menu')

    const categoryQuery = query(
      menuRef,
      where('category', '==', selectedCategory)
    )

    const unsubscribe = onSnapshot(
      categoryQuery,
      { includeMetadataChanges: true },
      (snapshot) => {
        const items = snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data(),
          pending: d.metadata.hasPendingWrites,
        }))

        setFilteredItems(items)
        setFilteredFromCache(snapshot.metadata.fromCache)
        setFilteredLoading(false)
      },
      (err) => {
        setFilteredError(err.message)
        setFilteredLoading(false)
      }
    )

    return unsubscribe
  }, [vendorId, selectedCategory])

  // Generate category buttons from actual menu documents.
  const categories = useMemo(() => {
    const unique = new Set()

    for (const item of allItems) {
      if (
        typeof item.category === 'string' &&
        item.category.trim() !== ''
      ) {
        unique.add(item.category.trim())
      }
    }

    return [
      ALL_CATEGORIES,
      ...Array.from(unique).sort((a, b) => a.localeCompare(b)),
    ]
  }, [allItems])

  const isAll = selectedCategory === ALL_CATEGORIES

  return {
    allItems,
    items: isAll ? allItems : filteredItems,
    categories,
    loading: allLoading || (!isAll && filteredLoading),
    fromCache: isAll ? allFromCache : filteredFromCache,
    error: isAll ? allError : filteredError || allError,
  }
}
