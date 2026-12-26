
import { useEffect, useState } from 'react'
import { Link } from 'react-router'

const STORAGE_KEY = 'campuseats-recently-viewed'

export function saveRecentlyViewed(items) {
  try {
    const existing = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || '[]'
    )

    // Put existing items first so updated item data takes priority.
    const updated = [...existing, ...items]

    const unique = Array.from(
      new Map(updated.map((item) => [item.id, item])).values()
    )

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(unique.slice(0, 8))
    )
  } catch (error) {
    console.error('Unable to save recently viewed items:', error)
  }
}

function RecentlyViewed() {
  const [items, setItems] = useState([])

  useEffect(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || '[]'
      )

      setItems(saved.slice(0, 4))
    } catch (error) {
      console.error('Unable to load recently viewed items:', error)
    }
  }, [])

  if (items.length === 0) return null

  return (
    <section className="recently-viewed">
      <h2 className="section-title">Recently Viewed</h2>

      <div className="grid">
        {items.map((item) => (
          <article className="card menu-card" key={item.id}>
            <div className="thumb">
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                />
              ) : (
                <span aria-hidden="true">
                  {item.name.charAt(0)}
                </span>
              )}
            </div>

            <div className="menu-card-content">
              <h3>{item.name}</h3>
              <p className="muted">{item.description}</p>
              <p className="price">
                RM {Number(item.price).toFixed(2)}
              </p>
              <Link to={item.vendorPath}>View menu</Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default RecentlyViewed
