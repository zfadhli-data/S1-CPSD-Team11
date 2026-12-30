
import { useEffect, useState } from 'react'
import { Link } from 'react-router'

import {
  doc,
  onSnapshot,
  setDoc,
  deleteDoc,
  serverTimestamp,
} from 'firebase/firestore'

import { db } from '../../firebase.js'
import { useAuth } from '../../hooks/useAuth.js'

const STORAGE_KEY = 'campuseats-recently-viewed'
const MAX_ITEMS = 5

function readLocalRecentlyViewed() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || '[]'
    )

    return Array.isArray(saved) ? saved : []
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
    console.error('Unable to save recently viewed:', error)
  }
}

function mergeRecentlyViewed(existing = [], incoming) {
  const merged = [
    incoming,
    ...existing.filter(item => item.id !== incoming.id),
  ]

  return merged.slice(0, MAX_ITEMS)
}

// Record one individual menu item.
export function saveRecentlyViewed(uid, item) {
  if (!item?.id) return

  const updated = mergeRecentlyViewed(
    readLocalRecentlyViewed(),
    item
  )

  writeLocalRecentlyViewed(updated)

  if (!uid) return

  setDoc(doc(db, 'recent', uid), {
    items: updated,
    updatedAt: serverTimestamp(),
  }).catch(error => {
    console.error('Unable to sync recently viewed:', error)
  })
}

// Clear all recently viewed items.
export async function clearRecentlyViewed(uid) {
  localStorage.removeItem(STORAGE_KEY)

  if (uid) {
    await deleteDoc(doc(db, 'recent', uid))
  }
}

function RecentlyViewed() {
  const { user } = useAuth()

  const [items, setItems] = useState(readLocalRecentlyViewed())
  const [pending, setPending] = useState(false)
  const [clearing, setClearing] = useState(false)

  useEffect(() => {
    setItems(readLocalRecentlyViewed())

    if (!user?.uid) return

    const recentRef = doc(db, 'recent', user.uid)

    const unsubscribe = onSnapshot(
      recentRef,
      { includeMetadataChanges: true },
      snapshot => {
        setPending(snapshot.metadata.hasPendingWrites)

        if (snapshot.exists()) {
          const savedItems = snapshot.data().items || []

          setItems(savedItems.slice(0, MAX_ITEMS))
          writeLocalRecentlyViewed(savedItems)
        } else if (!snapshot.metadata.fromCache) {
          setItems([])
          localStorage.removeItem(STORAGE_KEY)
        }
      },
      error => {
        console.error('Recently Viewed listener error:', error)
      }
    )

    return () => unsubscribe()
  }, [user?.uid])

  async function handleClearAll() {
    if (items.length === 0 || clearing) return

    const confirmed = window.confirm(
      'Are you sure you want to clear your recently viewed items?'
    )

    if (!confirmed) return

    setClearing(true)

    // Hide the entire section immediately.
    setItems([])
    localStorage.removeItem(STORAGE_KEY)

    try {
      await clearRecentlyViewed(user?.uid)
    } catch (error) {
      console.error('Unable to clear Recently Viewed:', error)
    } finally {
      setClearing(false)
    }
  }

  // Hide the whole section when there are no recent items.
  if (items.length === 0) {
    return null
  }

  return (
    <section className="recently-viewed">
      <div className="recently-viewed-heading">
        <div className="recently-viewed-title-group">
          <div className="recently-viewed-icon" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              width="21"
              height="21"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            </svg>
          </div>

          <div>
            <h2>Recently Viewed</h2>
            <p>Your recently viewed menu items (up to 5).</p>
          </div>
        </div>

        <button
          type="button"
          className="recently-viewed-clear"
          onClick={handleClearAll}
          disabled={clearing}
        >
          {clearing ? 'Clearing...' : 'Clear All'}
        </button>
      </div>

      {pending && (
        <p className="recently-viewed-sync" role="status">
          Syncing your recent items...
        </p>
      )}

      <div className="recently-viewed-grid">
        {items.map(item => (
          <Link
            key={item.id}
            to={item.vendorPath || `/vendor/${item.vendorId}`}
            className="recently-viewed-item"
            aria-label={`Open ${item.vendorName || 'vendor'} menu`}
          >
            <div className="recently-viewed-thumb">
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                />
              ) : (
                <span>{item.name?.charAt(0) || '?'}</span>
              )}
            </div>

            <div className="recently-viewed-info">
              <h3>{item.name}</h3>

              <p>{item.vendorName || 'Campus vendor'}</p>

              <span className="recently-viewed-price">
                RM {Number(item.price || 0).toFixed(2)}
              </span>
            </div>

            <span className="recently-viewed-arrow" aria-hidden="true">
              ›
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default RecentlyViewed
