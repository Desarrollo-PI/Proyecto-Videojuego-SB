'use strict'

import {
  collection,
  getDocs,
  addDoc,
  query,
  where,
  updateDoc,
} from 'firebase/firestore'
import { db } from '../firebase-config'
import { newUser } from './new-user'

const userCollection = collection(db, 'users')

export const createUser = async (dataUser) => {
  const user = newUser(dataUser)

  try {
    const res = await addDoc(userCollection, user)
    return {
      success: true,
      data: res,
    }
  } catch (error) {
    return {
      success: false,
      error,
    }
  }
}

export const getUser = async (email) => {
  try {
    const res = await getDocs(
      query(userCollection, where('email', '==', email))
    )

    if (res.empty) {
      return {
        success: false,
        data: null,
      }
    }
    const data = res.docs.map((doc) => doc.data())
    return {
      success: true,
      data,
    }
  } catch (error) {
    return {
      success: false,
      error,
    }
  }
}

export const updateUser = async (email, userData) => {
  try {
    const res = await getDocs(
      query(userCollection, where('email', '==', email))
    )
    if (res.empty) {
      return {
        success: false,
        data: null,
      }
    }
    const user = res.docs[0]
    await updateDoc(user.ref, userData)
    return {
      success: true,
    }
  } catch (error) {
    return {
      success: false,
      error,
    }
  }
}
