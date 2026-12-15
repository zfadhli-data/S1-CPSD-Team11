// Author: 2412181 | Feature: Category Filter

import { useMemo, useState } from 'react'

export const ALL_CATEGORIES = 'All'

export function useCategoryFilter(items = []) {
  const [selectedCategory, setSelectedCategory] = useState(ALL_CATEGORIES)

  const categories = useMemo(() => {
    const unique = new Set()

    for (const item of items) {
      if (typeof item?.category === 'string' && item.category.trim() !== '') {
        unique.add(item.category.trim())
      }
    }

    return [ALL_CATEGORIES, ...Array.from(unique)]
  }, [items])

  const filteredItems = useMemo(() => {
    if (selectedCategory === ALL_CATEGORIES) {
      return items
    }

    return items.filter(
      (item) =>
        typeof item?.category === 'string' &&
        item.category.trim() === selectedCategory
    )
  }, [items, selectedCategory])

  return {
    categories,
    selectedCategory,
    setSelectedCategory,
    filteredItems,
  }
}