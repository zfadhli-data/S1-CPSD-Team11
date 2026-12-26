
import { useEffect } from 'react'
import { Link, useParams } from 'react-router'
import { useVendors } from '../hooks/useVendors.js'
import MenuList from '../components/MenuList.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'
import { CategoryFilter, useCategoryFilter } from '../features/category-filter' // 2412181
import { QueueEstimator } from '../features/queue-estimator' // 2413483
import { saveRecentlyViewed } from '../components/RecentlyViewed.jsx'

// The :id part of /vendor/:id arrives through useParams().
function VendorPage() {
  const { id } = useParams()
  const { vendors, loading, error, reload } = useVendors()
  const vendor = vendors.find((v) => v.id === id)

  const { categories, selectedCategory, setSelectedCategory, filteredItems } =
    useCategoryFilter(vendor?.menu ?? []) // 2412181

  // Lab 10 B5: Save recently viewed menu items.
  useEffect(() => {
    if (!vendor?.menu?.length) return

    const viewedItems = vendor.menu.map((item) => ({
      ...item,
      vendorPath: `/vendor/${vendor.id}`,
    }))

    saveRecentlyViewed(viewedItems)
  }, [vendor])

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={reload} />

  if (!vendor) {
    return (
      <section>
        <h2 className="section-title">Vendor not found</h2>
        <p className="muted">
          There is no vendor called “{id}”. <Link to="/">Back to vendors</Link>
        </p>
      </section>
    )
  }

  return (
    <section>
      <p><Link to="/">← All vendors</Link></p>
      <h2 className="section-title">{vendor.name}</h2>
      <p className="muted">{vendor.location} · {vendor.openHours}</p>

      <QueueEstimator shopId={vendor.id} />

      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      <MenuList items={filteredItems} />
    </section>
  )
}

export default VendorPage
