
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
  setDoc,
  serverTimestamp,
} from 'firebase/firestore'

import { auth, db } from '../firebase.js'
import { AuthContext } from './auth-context.js'

// Automatically create or update the user's Firestore profile.
async function syncUserToFirestore(firebaseUser, isNewUser = false) {
  if (!firebaseUser) return

  const userRef = doc(db, 'users', firebaseUser.uid)

  const userData = {
    email: firebaseUser.email || '',
    displayName: firebaseUser.displayName || '',
    lastLoginAt: serverTimestamp(),
  }

  if (isNewUser) {
    userData.createdAt = serverTimestamp()
  }

  await setDoc(userRef, userData, { merge: true })
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      try {
        if (firebaseUser) {
          await syncUserToFirestore(firebaseUser)
        }

        setUser(firebaseUser)
      } catch (error) {
        console.error('Firestore user sync failed:', error)
        setUser(firebaseUser)
      } finally {
        setLoading(false)
      }
    })

    return unsubscribe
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

    await syncUserToFirestore({
      ...credential.user,
      displayName: name,
    }, true)

    setUser(credential.user)
  }

  async function login(email, password) {
    const credential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    )

    await syncUserToFirestore(credential.user)

    return credential
  }

  async function loginWithGoogle() {
    const credential = await signInWithPopup(
      auth,
      new GoogleAuthProvider()
    )

    await syncUserToFirestore(credential.user)

    return credential
  }

  function logout() {
    return signOut(auth)
  }

  const value = {
    user,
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
