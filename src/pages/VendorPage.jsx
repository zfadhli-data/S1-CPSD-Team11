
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
} from '../features/category-filter'

import {
  QueueEstimator,
} from '../features/queue-estimator'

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

  const vendor = vendors.find(v => v.id === id)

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
      snapshot => {
        setOwnerUid(
          snapshot.exists()
            ? snapshot.data().ownerUid ?? null
            : null
        )
        setOwnerLoading(false)
      },
      err => {
        console.error('Vendor owner error:', err)
        setOwnerError(err.message)
        setOwnerLoading(false)
      }
    )

    setMenuLoading(true)

    const unsubscribeMenu = onSnapshot(
      collection(db, 'vendors', id, 'menu'),
      snapshot => {
        const items = snapshot.docs.map(d => ({
          id: d.id,
          ...d.data(),
        }))

        setMenu(items)
        setMenuLoading(false)
      },
      err => {
        console.error('Vendor menu error:', err)
        setMenuLoading(false)
      }
    )

    return () => {
      unsubscribeVendor()
      unsubscribeMenu()
    }
  }, [id])

  const {
    categories,
    selectedCategory,
    setSelectedCategory,
    filteredItems,
  } = useCategoryFilter(menu)

  const menuItems = filteredItems.map(item => ({
    ...item,
    vendorId: vendor?.id,
    vendorName: vendor?.name,
    vendorOwnerUid: ownerUid,
    vendorPath: `/vendor/${vendor?.id}`,
  }))

  // Record only the menu item that the user clicks.
  function handleViewItem(item) {
    saveRecentlyViewed(user?.uid, {
      ...item,
      vendorId: vendor.id,
      vendorName: vendor.name,
      vendorOwnerUid: ownerUid,
      vendorPath: `/vendor/${vendor.id}`,
    })
  }

  if (loading || ownerLoading || menuLoading) {
    return <Loading />
  }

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
        <h2 className="section-title">Vendor not found</h2>

        <p className="muted">
          There is no vendor called “{id}”.{' '}
          <Link to="/">Back to vendors</Link>
        </p>
      </section>
    )
  }

  return (
    <section>
      <p>
        <Link to="/">← All vendors</Link>
      </p>

      <h2 className="section-title">{vendor.name}</h2>

      <p className="muted">
        {vendor.location} · {vendor.openHours}
      </p>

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

      <MenuList
        items={menuItems}
        onView={handleViewItem}
      />
    </section>
  )
}

export default VendorPage
