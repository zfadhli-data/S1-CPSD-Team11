
import { useVendors } from '../hooks/useVendors.js'
import {
  Loading,
  ErrorMessage,
} from '../components/Status.jsx'

import { ShopSearch } from '../features/shop-search/index.js'

import {
  RecentlyViewed,
} from '../features/recently-viewed'

function HomePage() {
  const {
    vendors,
    loading,
    error,
    reload,
  } = useVendors()

  if (loading) return <Loading />

  if (error) {
    return (
      <ErrorMessage
        message={error}
        onRetry={reload}
      />
    )
  }

  return (
    <section>
      <RecentlyViewed />

      <ShopSearch vendors={vendors} />
    </section>
  )
}

export default HomePage
