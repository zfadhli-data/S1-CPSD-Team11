
// Feature: Shop Search · owner 2410829
// Allows students to search shops, locations and menu items.

import { useState } from 'react'
import VendorCard from '../../components/VendorCard.jsx'
import { useAuth } from '../../hooks/useAuth.js'
import { useShopSearch } from './useShopSearch.js'
import { useSearchHistory } from './useSearchHistory.js'

function ShopSearch({ vendors }) {
  const [searchTerm, setSearchTerm] = useState('')
  const { user } = useAuth()

  const results = useShopSearch(vendors, searchTerm)
  const { history, error, saveSearch } = useSearchHistory(user)

  async function handleSubmit(event) {
    event.preventDefault()

    if (!searchTerm.trim()) return

    await saveSearch(searchTerm, results)
  }

  function handleHistoryClick(term) {
    setSearchTerm(term)
  }

  return (
    <section className="shop-search">
      <h2 className="section-title">Find Your Favourite Food</h2>

      <p className="muted">
        Search by shop name, location or menu.
      </p>

      <form className="search-form" onSubmit={handleSubmit}>
        <input
          type="search"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="Search shops, food or drinks..."
          aria-label="Search shops and menu"
        />

        {searchTerm && (
          <button
            type="button"
            className="search-clear"
            onClick={() => setSearchTerm('')}
          >
            Clear
          </button>
        )}

        <button type="submit" className="search-button">
          Search
        </button>
      </form>

      {user && history.length > 0 && (
        <div className="search-history">
          <p className="muted">Recent searches:</p>

          <div className="history-list">
            {history.map((item) => (
              <button
                key={item.id}
                type="button"
                className="history-chip"
                onClick={() => handleHistoryClick(item.query)}
              >
                {item.query}
              </button>
            ))}
          </div>
        </div>
      )}

      {error && (
        <p className="search-error" role="status">
          {error}
        </p>
      )}

      <h2 className="section-title">
        {searchTerm.trim()
          ? `Search Results (${results.length})`
          : 'Choose a vendor'}
      </h2>

      {results.length > 0 ? (
        <div className="vendor-grid">
          {results.map((vendor) => (
            <VendorCard key={vendor.id} vendor={vendor} />
          ))}
        </div>
      ) : (
        <div className="search-empty">
          <h3>No results found</h3>
          <p>Try another shop name, location or menu item.</p>
        </div>
      )}
    </section>
  )
}

export default ShopSearch
