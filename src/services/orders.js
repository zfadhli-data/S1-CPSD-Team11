import {
    collection,
    doc,
    writeBatch,
    serverTimestamp,
    onSnapshot,
    query,
    where,
    updateDoc,
} from 'firebase/firestore'

import { db } from '../firebase.js'

export const STATUSES = [
    'Received',
    'Preparing',
    'Ready',
    'Collected',
]

// Save orders to Firestore
export async function placeOrders(user, cart, details) {
    if (!user?.uid) {
        throw new Error('User is not logged in.')
    }

    if (!cart.length) {
        throw new Error('Cart is empty.')
    }

    const byVendor = new Map()

    for (const line of cart) {
        const vendorId = line.item.vendorId

        if (!vendorId || !line.item.vendorOwnerUid) {
            throw new Error(
                'Vendor information is missing from a cart item.'
            )
        }

        const lines = byVendor.get(vendorId) ?? []

        lines.push(line)
        byVendor.set(vendorId, lines)
    }

    const batch = writeBatch(db)

    for (const [vendorId, lines] of byVendor) {
        const orderRef = doc(collection(db, 'orders'))

        const firstItem = lines[0].item

        batch.set(orderRef, {
            studentUid: user.uid,
            studentName: details.name,
            mahallah: details.mahallah,
            pickupTime: details.pickupTime,

            vendorId,
            vendorName: firstItem.vendorName,
            vendorOwnerUid: firstItem.vendorOwnerUid,

            items: lines.map(({ item, qty, note }) => ({
                itemId: item.id,
                name: item.name,
                price: Number(item.price),
                qty,
                note: note || '',
            })),

            total: lines.reduce(
                (sum, { item, qty }) =>
                    sum + Number(item.price) * qty,
                0
            ),

            status: 'Received',
            createdAt: serverTimestamp(),
        })
    }

    await batch.commit()
}

// Student views own orders
export function subscribeToMyOrders(uid, onData, onError) {
    const q = query(
        collection(db, 'orders'),
        where('studentUid', '==', uid)
    )

    return onSnapshot(
        q,
        (snapshot) => {
            const orders = snapshot.docs.map((d) => ({
                id: d.id,
                ...d.data(),
            }))

            onData(orders)
        },
        onError
    )
}

// Vendor views incoming orders
export function subscribeToVendorOrders(
    ownerUid,
    onData,
    onError
) {
    const q = query(
        collection(db, 'orders'),
        where('vendorOwnerUid', '==', ownerUid)
    )

    return onSnapshot(
        q,
        (snapshot) => {
            const orders = snapshot.docs.map((d) => ({
                id: d.id,
                ...d.data(),
            }))

            onData(orders)
        },
        onError
    )
}

// Vendor updates order status
export function updateOrderStatus(orderId, status) {
    if (!STATUSES.includes(status)) {
        throw new Error('Invalid order status.')
    }

    return updateDoc(
        doc(db, 'orders', orderId),
        { status }
    )
}