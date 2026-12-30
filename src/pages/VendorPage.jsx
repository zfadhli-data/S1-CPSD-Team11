
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'

import {
  collection,
  doc,
  onSnapshot,
} from 'firebase/firestore'

import { db } from '../firebase.js'

import { useVendors } from '../hooks/useVendors.js'
import { useAuth } from '../hooks/useAuth.js'

import MenuList from '../components/MenuList.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

import {
  CategoryFilter,
  useCategoryFilter,
} from '../features/category-filter' // 2412181

import {
  QueueEstimator,
} from '../features/queue-estimator' // 2413483

import {
  saveRecentlyViewed,
} from '../features/recently-viewed'

function VendorPage() {
  const { id } = useParams()
  const { user } = useAuth()

  const {
    vendors,
    loading,
    error,
    reload,
  } = useVendors()

  const vendor = vendors.find((v) => v.id === id)

  // Get vendor owner UID and menu subcollection from Firestore
  const [ownerUid, setOwnerUid] = useState(null)
  const [ownerLoading, setOwnerLoading] = useState(true)
  const [ownerError, setOwnerError] = useState('')
  const [menu, setMenu] = useState([])
  const [menuLoading, setMenuLoading] = useState(true)

  useEffect(() => {
    if (!id) {
      setOwnerLoading(false)
      setMenuLoading(false)
      return
    }

    setOwnerLoading(true)
    setOwnerError('')
    setOwnerUid(null)

    const unsubscribeVendor = onSnapshot(
      doc(db, 'vendors', id),
      (snapshot) => {
        setOwnerUid(
          snapshot.exists()
            ? snapshot.data().ownerUid ?? null
            : null
        )
        setOwnerLoading(false)
      },
      (err) => {
        console.error('Vendor owner error:', err)
        setOwnerError(err.message)
        setOwnerLoading(false)
      }
    )

    setMenuLoading(true)

    const unsubscribeMenu = onSnapshot(
      collection(db, 'vendors', id, 'menu'),
      (snapshot) => {
        const items = snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        }))

        setMenu(items)
        setMenuLoading(false)
      },
      (err) => {
        console.error('Vendor menu error:', err)
        setMenuLoading(false)
      }
    )

    return () => {
      unsubscribeVendor()
      unsubscribeMenu()
    }
  }, [id])

  // Category Filter
  const {
    categories,
    selectedCategory,
    setSelectedCategory,
    filteredItems,
  } = useCategoryFilter(menu)

  // Add vendor information for checkout
  const menuItems = filteredItems.map((item) => ({
    ...item,
    vendorId: vendor?.id,
    vendorName: vendor?.name,
    vendorOwnerUid: ownerUid,
  }))

  // Recently Viewed - Week 11 Offline-First Integration
  useEffect(() => {
    if (!vendor || !menu.length) return

    const viewedItems = menu.map((item) => ({
      ...item,
      vendorId: vendor.id,
      vendorName: vendor.name,
      vendorOwnerUid: ownerUid,
      vendorPath: `/vendor/${vendor.id}`,
    }))

    // Save locally and queue Firestore write for logged-in users
    saveRecentlyViewed(user?.uid, viewedItems)
  }, [vendor, menu, ownerUid, user?.uid])

  // Wait for vendor data, owner UID, and menu from Firestore
  if (loading || ownerLoading || menuLoading) return <Loading />

  if (error) {
    return (
      <ErrorMessage
        message={error}
        onRetry={reload}
      />
    )
  }

  if (!vendor) {
    return (
      <section>
        <h2 className="section-title">
          Vendor not found
        </h2>

        <p className="muted">
          There is no vendor called “{id}”.{' '}
          <Link to="/">
            Back to vendors
          </Link>
        </p>
      </section>
    )
  }

  return (
    <section>
      <p>
        <Link to="/">
          ← All vendors
        </Link>
      </p>

      <h2 className="section-title">
        {vendor.name}
      </h2>

      <p className="muted">
        {vendor.location}
        {' · '}
        {vendor.openHours}
      </p>

      {/* Owner information warning */}
      {ownerError && (
        <p className="field-error" role="alert">
          Could not load vendor information: {ownerError}
        </p>
      )}

      {!ownerLoading && !ownerUid && !ownerError && (
        <p className="muted">
          Vendor ownership information is unavailable.
        </p>
      )}

      <QueueEstimator shopId={vendor.id} />

      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      {/* Menu remains visible */}
      <MenuList items={menuItems} />
    </section>
  )
}

export default VendorPage
