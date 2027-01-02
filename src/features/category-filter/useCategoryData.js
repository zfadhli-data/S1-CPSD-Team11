// Feature: Category Filter · 2412181

import { useEffect, useState } from 'react'

// Loaded over HTTP, so the service worker caches it.
export function useCategoryData() {
  const [items, setItems] = useState([])

  useEffect(() => {
    fetch('/data/category-filter.json')
      .then((res) => res.json())
      .then((data) => setItems(data.items))
      .catch(() => setItems([]))
  }, [])

  return items
}