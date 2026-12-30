
import { useEffect, useState } from 'react'
import { Link } from 'react-router'

import {
  doc,
  onSnapshot,
  setDoc,
  serverTimestamp,
} from 'firebase/firestore'

import { db } from '../../firebase.js'
import { useAuth } from '../../hooks/useAuth.js'

const STORAGE_KEY = 'campuseats-recently-viewed'
const MAX_ITEMS = 8
const DISPLAY_ITEMS = 4

function readLocalRecentlyViewed() {
  try {
    return JSON.parse(
      localStorage.getItem(STORAGE_KEY) || '[]'
    )
  } catch (error) {
    console.error('Unable to read recently viewed:', error)
    return []
  }
}

function writeLocalRecentlyViewed(items) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(items.slice(0, MAX_ITEMS))
    )
  } catch (error) {
    console.error('Unable to save recently viewed locally:', error)
  }
}

function mergeRecentlyViewed(existing = [], incoming = []) {
  const merged = [...incoming, ...existing]

  const unique = Array.from(
    new Map(
      merged.map((item) => [item.id, item])
    ).values()
  )

  return unique.slice(0, MAX_ITEMS)
}

// Save locally and queue a Firestore write.
// Firestore persistence handles synchronization when online again.
export function saveRecentlyViewed(uid, items) {
  const existing = readLocalRecentlyViewed()
  const updated = mergeRecentlyViewed(existing, items)

  writeLocalRecentlyViewed(updated)

  if (!uid || updated.length === 0) return

  const recentRef = doc(db, 'recent', uid)

  setDoc(
    recentRef,
    {
      items: updated,
      updatedAt: serverTimestamp(),
    }
  ).catch((error) => {
    console.error('Unable to queue recently viewed:', error)
  })
}

function RecentlyViewed() {
  const { user } = useAuth()

  const [items, setItems] = useState([])
  const [pending, setPending] = useState(false)
  const [fromCache, setFromCache] = useState(false)

  useEffect(() => {
    // Display locally saved items immediately.
    setItems(readLocalRecentlyViewed().slice(0, DISPLAY_ITEMS))

    if (!user?.uid) return

    const recentRef = doc(db, 'recent', user.uid)

    const unsubscribe = onSnapshot(
      recentRef,
      { includeMetadataChanges: true },
      (snapshot) => {
        setPending(snapshot.metadata.hasPendingWrites)
        setFromCache(snapshot.metadata.fromCache)

        if (snapshot.exists()) {
          const savedItems = snapshot.data().items || []

          setItems(savedItems.slice(0, DISPLAY_ITEMS))
          writeLocalRecentlyViewed(savedItems)
        }
      },
      (error) => {
        console.error('Recently viewed listener failed:', error)
      }
    )

    return () => unsubscribe()
  }, [user?.uid])

  if (items.length === 0) return null

  return (
    <section className="recently-viewed">
      <div className="recently-viewed-header">
        <h2 className="section-title">Recently Viewed</h2>

        {pending && (
          <span className="muted" role="status">
            Waiting to sync...
          </span>
        )}

        {!pending && fromCache && (
          <span className="muted">
            Showing saved items
          </span>
        )}
      </div>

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
                  {item.name?.charAt(0) || '?'}
                </span>
              )}
            </div>

            <div className="menu-card-content">
              <h3>{item.name}</h3>

              <p className="muted">
                {item.description}
              </p>

              <p className="price">
                RM {Number(item.price || 0).toFixed(2)}
              </p>

              <Link to={item.vendorPath}>
                View menu
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default RecentlyViewed
