import { initializeApp } from 'firebase/app'
import { getAnalytics } from 'firebase/analytics'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { setPersistence, browserSessionPersistence } from 'firebase/auth'

const firebaseConfig = {
  apiKey: 'AIzaSyA_9Vzgs0IuP6PR6ud1YJW26xlpmHpRD7Q',
  authDomain: 'rescate-hogwarts.firebaseapp.com',
  projectId: 'rescate-hogwarts',
  storageBucket: 'rescate-hogwarts.firebasestorage.app',
  messagingSenderId: '553757406712',
  appId: '1:553757406712:web:e8b5b65e7d049a4715920d',
}

export const fireBaseApp = initializeApp(firebaseConfig)
export const analytics = getAnalytics(fireBaseApp)
export const auth = getAuth(fireBaseApp)
export const db = getFirestore(fireBaseApp)

setPersistence(auth, browserSessionPersistence)
