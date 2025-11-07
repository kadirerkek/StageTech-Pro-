// src/store/useAuthStore.ts
import { create } from 'zustand'
import { User } from 'firebase/auth' // Firebase'den User tipini import ediyoruz

// Kullanıcı profilimiz için genişletilmiş bir tip tanımlayalım
interface UserProfile extends User {
  role?: 'Admin' | 'Yönetici' | 'Personel'
  department?: string
}

interface AuthState {
  user: UserProfile | null
  isLoading: boolean
  error: string | null
  setUser: (user: UserProfile | null) => void
  setLoading: (isLoading: boolean) => void
  setError: (error: string | null) => void
  clearAuth: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: true, // Başlangıçta oturum durumu kontrol edilirken true olabilir
  error: null,
  setUser: (user) => set({ user, isLoading: false, error: null }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error, isLoading: false }),
  clearAuth: () => set({ user: null, isLoading: false, error: null }),
}))
