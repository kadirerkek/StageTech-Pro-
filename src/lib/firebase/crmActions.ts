// src/lib/firebase/crmActions.ts
'use server'

import { firestore } from '@/lib/firebase/config'
import { customerSchema, CustomerFormData } from '@/schemas/crm'
import { collection, addDoc, getDocs, doc, updateDoc, deleteDoc, serverTimestamp, Timestamp } from 'firebase/firestore'
import { revalidatePath } from 'next/cache'
import { Customer } from '@/types/crm'

const customersCollection = collection(firestore, 'customers')

// Firestore belgesini Customer tipine dönüştüren yardımcı fonksiyon
const toCustomer = (doc: any): Customer => {
  const data = doc.data()
  return {
    id: doc.id,
    companyName: data.companyName,
    contactPerson: data.contactPerson,
    email: data.email,
    phone: data.phone,
    address: data.address,
    createdAt: (data.createdAt as Timestamp)?.toDate(),
    updatedAt: (data.updatedAt as Timestamp)?.toDate(),
  }
}

// Müşteri Ekleme
export async function addCustomer(formData: CustomerFormData) {
  const validation = customerSchema.safeParse(formData)

  if (!validation.success) {
    return { error: validation.error.format() }
  }

  try {
    const newCustomer = {
      ...validation.data,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    }
    const docRef = await addDoc(customersCollection, newCustomer)
    revalidatePath('/crm')
    return { data: { id: docRef.id } }
  } catch (error: any) {
    return { error: error.message }
  }
}

// Müşterileri Getirme
export async function getCustomers(): Promise<{ data?: Customer[]; error?: string }> {
  try {
    const snapshot = await getDocs(customersCollection)
    const customers = snapshot.docs.map(toCustomer)
    return { data: customers }
  } catch (error: any) {
    return { error: error.message }
  }
}

// Müşteri Güncelleme
export async function updateCustomer(id: string, formData: CustomerFormData) {
  const validation = customerSchema.safeParse(formData)

  if (!validation.success) {
    return { error: validation.error.format() }
  }

  try {
    const docRef = doc(firestore, 'customers', id)
    const updatedData = {
      ...validation.data,
      updatedAt: serverTimestamp(),
    }
    await updateDoc(docRef, updatedData)
    revalidatePath('/crm')
    return { data: { id } }
  } catch (error: any) {
    return { error: error.message }
  }
}

// Müşteri Silme
export async function deleteCustomer(id: string) {
  try {
    const docRef = doc(firestore, 'customers', id)
    await deleteDoc(docRef)
    revalidatePath('/crm')
    return { success: true }
  } catch (error: any) {
    return { error: error.message }
  }
}
