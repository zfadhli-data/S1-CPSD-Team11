// @vitest-environment jsdom
// Feature: Shop Search · owner 2410829

import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'

const mockMenus = {
  '2410829-barakah-cafe': [
    {
      id: '2410829-m1',
      name: 'Nasi Lemak Ayam',
      description: 'Coconut rice, fried chicken, sambal, egg and peanuts',
      category: 'Rice',
    },
    {
      id: '2410829-m3',
      name: 'Roti Canai',
      description: 'Flaky flatbread served with dhal curry',
      category: 'Bread',
    },
  ],
  '2413645-pinggan-panas': [
    {
      id: '2413645-1',
      name: 'Nasi Goreng Kampung',
      description: 'Fragrant village fried rice served hot',
      category: 'Rice',
    },
  ],
}

vi.mock('../../firebase.js', () => ({
  db: {},
}))

vi.mock('firebase/firestore', () => ({
  collection: vi.fn((_db, _col, vendorId, _sub) => ({ vendorId })),
  onSnapshot: vi.fn((ref, onNext) => {
    const items = mockMenus[ref.vendorId] || []
    onNext({
      docs: items.map((item) => ({
        id: item.id,
        data: () => item,
      })),
    })
    return () => {}
  }),
}))

import { useShopSearch } from './useShopSearch.js'

describe('useShopSearch', () => {
  const firestoreVendors = [
    {
      id: '2410829-barakah-cafe',
      name: 'Barakah Cafe',
      location: 'Mahallah Siddiq, Block B',
      openHours: '7:00 am - 10:00 pm',
      // Note: Firestore vendor documents do NOT have an inline `menu` field;
      // menus live in the `vendors/{id}/menu` subcollection.
    },
    {
      id: '2413645-pinggan-panas',
      name: 'Pinggan Panas',
      location: 'KICT, IIUM Gombak',
      openHours: '8:00 am - 6:00 pm',
    },
  ]

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('matches vendors by shop name', () => {
    const { result } = renderHook(() =>
      useShopSearch(firestoreVendors, 'Barakah Cafe')
    )

    expect(result.current).toHaveLength(1)
    expect(result.current[0].id).toBe('2410829-barakah-cafe')
  })

  it('matches vendors by menu items stored in Firestore menu subcollections (e.g. "nasi lemak")', () => {
    const { result } = renderHook(() =>
      useShopSearch(firestoreVendors, 'nasi lemak')
    )

    expect(result.current).toHaveLength(1)
    expect(result.current[0].name).toBe('Barakah Cafe')
  })

  it('returns empty array when neither shop details nor menu items match', () => {
    const { result } = renderHook(() =>
      useShopSearch(firestoreVendors, 'sushi')
    )

    expect(result.current).toHaveLength(0)
  })
})
