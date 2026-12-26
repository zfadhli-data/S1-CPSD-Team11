import { useEffect, useState } from 'react'

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from 'firebase/auth'

import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  onSnapshot,
  serverTimestamp,
} from 'firebase/firestore'

import { auth, db } from '../firebase.js'
import { AuthContext } from './auth-context.js'

// Sync user profile without overwriting existing roles.
async function syncUserToFirestore(firebaseUser) {
  if (!firebaseUser) return

  const userRef = doc(db, 'users', firebaseUser.uid)
  const userSnap = await getDoc(userRef)

  if (!userSnap.exists()) {
    await setDoc(userRef, {
      email: firebaseUser.email || '',
      displayName: firebaseUser.displayName || '',
      role: 'user',
      createdAt: serverTimestamp(),
      lastLoginAt: serverTimestamp(),
    })
    return
  }

  const existing = userSnap.data()

  const updates = {
    email: firebaseUser.email || '',
    displayName: firebaseUser.displayName || '',
    lastLoginAt: serverTimestamp(),
  }

  // Do not overwrite existing roles.
  // Older profiles without a role need manual migration.
  if (!existing.role) {
    console.warn(
      'Profile has no role. Add role manually in Firestore.'
    )
  }

  await updateDoc(userRef, updates)
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    let stopProfile = () => {}
    let sequence = 0

    const stopAuth = onAuthStateChanged(
      auth,
      async (firebaseUser) => {
        const current = ++sequence
        stopProfile()
        stopProfile = () => {}

        setUser(firebaseUser)
        setProfile(null)
        setLoading(true)

        if (!firebaseUser) {
          setLoading(false)
          return
        }

        try {
          await syncUserToFirestore(firebaseUser)

          if (!active || current !== sequence) return

          const unsubscribe = onSnapshot(
            doc(db, 'users', firebaseUser.uid),
            (snapshot) => {
              if (!active || current !== sequence) return

              setProfile(
                snapshot.exists() ? snapshot.data() : null
              )
              setLoading(false)
            },
            (error) => {
              console.error('Profile listener failed:', error)
              if (active && current === sequence) {
                setLoading(false)
              }
            }
          )

          if (active && current === sequence) {
            stopProfile = unsubscribe
          } else {
            unsubscribe()
          }
        } catch (error) {
          console.error('Firestore user sync failed:', error)
          if (active && current === sequence) {
            setLoading(false)
          }
        }
      }
    )

    return () => {
      active = false
      sequence++
      stopAuth()
      stopProfile()
    }
  }, [])

  async function register(name, email, password) {
    const credential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    )

    await updateProfile(credential.user, {
      displayName: name,
    })

    // Update the display name after registration.
    // The auth listener creates the Firestore profile.
    return credential
  }

  function login(email, password) {
    return signInWithEmailAndPassword(auth, email, password)
  }

  function loginWithGoogle() {
    return signInWithPopup(auth, new GoogleAuthProvider())
  }

  function logout() {
    return signOut(auth)
  }

  const role = profile?.role ?? null

  const value = {
    user,
    profile,
    role,
    loading,
    register,
    login,
    loginWithGoogle,
    logout,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}