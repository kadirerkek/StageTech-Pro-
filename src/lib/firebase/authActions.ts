// src/lib/firebase/authActions.ts
'use server'

import { auth } from '@/lib/firebase/config'
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth'

export async function registerUser(formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const confirmPassword = formData.get('confirmPassword') as string

  if (password !== confirmPassword) {
    return { error: 'Şifreler eşleşmiyor.' }
  }

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password)
    return { user: userCredential.user }
  } catch (error: any) {
    // Firebase'den gelen hata mesajlarını daha kullanıcı dostu hale getirebiliriz.
    // Örneğin, 'auth/email-already-in-use' -> 'Bu e-posta adresi zaten kullanılıyor.'
    return { error: error.message }
  }
}

export async function loginUser(formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password)
    return { user: userCredential.user }
  } catch (error: any) {
    return { error: error.message }
  }
}

export async function logoutUser() {
  try {
    await signOut(auth)
    return { success: true }
  } catch (error: any) {
    return { error: error.message }
  }
}
