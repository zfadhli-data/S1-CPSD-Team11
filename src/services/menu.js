import {
    collection,
    doc,
    onSnapshot,
    addDoc,
    updateDoc,
    deleteDoc,
} from 'firebase/firestore'

import { db } from '../firebase.js'

// Get shop menu
export function subscribeToShopMenu(
    shopId,
    onData,
    onError
) {
    return onSnapshot(
        collection(db, 'vendors', shopId, 'menu'),
        (snapshot) => {
            const menu = snapshot.docs.map((d) => ({
                id: d.id,
                ...d.data(),
            }))

            onData(menu)
        },
        onError
    )
}

// Add menu item
export function addMenuItem(shopId, item) {
    return addDoc(
        collection(db, 'vendors', shopId, 'menu'),
        {
            ...item,
            available: true,
        }
    )
}

// Update menu item
export function updateMenuItem(shopId, itemId, data) {
    return updateDoc(
        doc(db, 'vendors', shopId, 'menu', itemId),
        data
    )
}

// Delete menu item
export function deleteMenuItem(shopId, itemId) {
    return deleteDoc(
        doc(db, 'vendors', shopId, 'menu', itemId)
    )
}