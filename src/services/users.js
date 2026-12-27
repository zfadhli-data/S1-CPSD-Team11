import {
    collection,
    doc,
    onSnapshot,
    updateDoc,
} from 'firebase/firestore'

import { db } from '../firebase.js'

// Get all registered users (admin only)
export function subscribeToUsers(onData, onError) {
    return onSnapshot(
        collection(db, 'users'),
        (snapshot) => {
            const users = snapshot.docs.map((d) => ({
                id: d.id,
                ...d.data(),
            }))

            onData(users)
        },
        onError
    )
}

// Admin updates a user's role
export function updateUserRole(uid, role) {
    if (!['user', 'vendor'].includes(role)) {
        throw new Error('Invalid role')
    }

    return updateDoc(
        doc(db, 'users', uid),
        { role }
    )
}