
import { useVendors } from '../hooks/useVendors.js'
import { useOnlineStatus } from '../hooks/useOnlineStatus.js'

import {
  Loading,
  ErrorMessage,
} from '../components/Status.jsx'

import { ShopSearch } from '../features/shop-search/index.js'

import {
  RecentlyViewed,
} from '../features/recently-viewed'

function HomePage() {
  const online = useOnlineStatus()

  const {
    vendors,
    loading,
    error,
    reload,
  } = useVendors()

  if (loading) return <Loading />

  if (error) {
    if (!online) {
      return (
        <section>
          <p className="muted" role="status">
            You are offline and no cached shop data is available.
            Please reconnect to the internet to load shops.
          </p>
        </section>
      )
    }

    return (
      <ErrorMessage
        message={error}
        onRetry={reload}
      />
    )
  }

  if (!online && vendors.length === 0) {
    return (
      <section>
        <p className="muted" role="status">
          You are offline and no cached shop data is available.
          Please reconnect to the internet to load shops.
        </p>

        <RecentlyViewed />
      </section>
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
