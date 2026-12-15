// Feature: Shop Search · owner 2410829
// Allows students to search shops, locations and menu items.

import { useMemo } from 'react'

export function useShopSearch(vendors, searchTerm) {
  return useMemo(() => {
    const keyword = searchTerm.trim().toLowerCase()

    if (!keyword) return vendors

    return vendors.filter((vendor) => {
      const vendorDetails = [
        vendor.name,
        vendor.location,
        vendor.openHours,
      ].join(' ').toLowerCase()

      const matchingMenu = (vendor.menu || []).some((item) => {
        const menuDetails = [
          item.name,
          item.description,
          item.category,
        ].join(' ').toLowerCase()

        return menuDetails.includes(keyword)
      })

      return vendorDetails.includes(keyword) || matchingMenu
    })
  }, [vendors, searchTerm])
}
