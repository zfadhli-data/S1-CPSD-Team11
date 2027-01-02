// Feature: Shop Search · owner 2410829
// Allows students to search shops, locations and menu items.

import { useEffect, useMemo, useState } from 'react'
import { collection, onSnapshot } from 'firebase/firestore'
import { db } from '../../firebase.js'

export function useShopSearch(vendors, searchTerm) {
  const [menusByVendor, setMenusByVendor] = useState({})

  // Stable key of vendor IDs that need their `vendors/{id}/menu` subcollection loaded
  const vendorIdsKey = useMemo(
    () =>
      (vendors || [])
        .filter((vendor) => vendor?.id && !Array.isArray(vendor.menu))
        .map((vendor) => vendor.id)
        .sort()
        .join(','),
    [vendors]
  )

  useEffect(() => {
    if (!vendorIdsKey) return

    const ids = vendorIdsKey.split(',').filter(Boolean)

    const unsubscribes = ids.map((vendorId) => {
      const menuRef = collection(db, 'vendors', vendorId, 'menu')

      return onSnapshot(
        menuRef,
        (snapshot) => {
          const items = snapshot.docs.map((document) => ({
            id: document.id,
            ...document.data(),
          }))

          setMenusByVendor((prev) => ({
            ...prev,
            [vendorId]: items,
          }))
        },
        (err) => {
          console.error(`Shop Search menu listener error (${vendorId}):`, err)
        }
      )
    })

    return () => {
      unsubscribes.forEach((unsubscribe) => unsubscribe())
    }
  }, [vendorIdsKey])

  return useMemo(() => {
    const list = vendors || []
    const keyword = searchTerm.trim().toLowerCase()

    if (!keyword) return list

    return list.filter((vendor) => {
      const vendorDetails = [
        vendor.name,
        vendor.location,
        vendor.openHours,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()

      const menuItems = Array.isArray(vendor.menu)
        ? vendor.menu
        : menusByVendor[vendor.id] || []

      const matchingMenu = menuItems.some((item) => {
        const menuDetails = [
          item.name,
          item.description,
          item.category,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()

        return menuDetails.includes(keyword)
      })

      return vendorDetails.includes(keyword) || matchingMenu
    })
  }, [vendors, menusByVendor, searchTerm])
}
