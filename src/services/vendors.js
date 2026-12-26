
import {
  collection,
  doc,
  serverTimestamp,
  writeBatch,
} from 'firebase/firestore'

import { db } from '../firebase.js'

// Seed demo vendors and their menu items into Firestore.
export async function seedDemoData(vendors) {
  if (!Array.isArray(vendors) || vendors.length === 0) {
    throw new Error('No vendor data found.')
  }

  const batch = writeBatch(db)

  let menuCount = 0

  for (const vendor of vendors) {
    if (!vendor.id || !vendor.name || !Array.isArray(vendor.menu)) {
      throw new Error(`Invalid vendor data: ${vendor.id || 'unknown'}`)
    }

    const vendorRef = doc(db, 'vendors', vendor.id)

    // Store vendor information in the vendors collection.
    // Merge prevents existing fields such as ownerUid from being erased.
    batch.set(
      vendorRef,
      {
        id: vendor.id,
        name: vendor.name,
        location: vendor.location ?? '',
        openHours: vendor.openHours ?? '',
        isOpen: vendor.isOpen ?? false,
        seededAt: serverTimestamp(),
      },
      { merge: true }
    )

    // Store each menu item in the vendor's menu subcollection.
    for (const item of vendor.menu) {
      if (!item.id || !item.name) {
        throw new Error(`Invalid menu item in vendor: ${vendor.id}`)
      }

      const menuRef = doc(
        collection(vendorRef, 'menu'),
        item.id
      )

      batch.set(menuRef, item, { merge: true })

      menuCount++
    }
  }

  await batch.commit()

  return {
    vendorCount: vendors.length,
    menuCount,
  }
}
