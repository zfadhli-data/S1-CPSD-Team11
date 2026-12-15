// Feature: order-notes · 2419593
import { collection, addDoc, getDocs, query, where, serverTimestamp } from 'firebase/firestore'
import { db, auth } from '../../firebase.js'

const LOCAL_KEY = 'campuseats_2419593_order_notes'

function saveLocalNote(record) {
    const existing = JSON.parse(localStorage.getItem(LOCAL_KEY) || '[]')
    localStorage.setItem(LOCAL_KEY, JSON.stringify([record, ...existing]))
}

export function getLocalNotes() {
    return JSON.parse(localStorage.getItem(LOCAL_KEY) || '[]')
}

export async function saveOrderNote({ orderSummary, note }) {
    const cleanNote = (note || '').trim()
    if (!cleanNote) return null

    const user = auth?.currentUser
    const record = {
        userId: user ? user.uid : 'guest',
        orderSummary,
        note: cleanNote,
        createdAtClient: new Date().toISOString(),
    }

    saveLocalNote(record)

    if (user && db) {
        await addDoc(collection(db, 'orderNotes'), {
            ...record,
            createdAt: serverTimestamp(),
        })
    }

    return record
}

export async function fetchUserOrderNotes() {
    const user = auth?.currentUser
    if (!user || !db) return getLocalNotes()

    try {
        const q = query(collection(db, 'orderNotes'), where('userId', '==', user.uid))
        const snap = await getDocs(q)
        return snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
    } catch {
        return getLocalNotes()
    }
}