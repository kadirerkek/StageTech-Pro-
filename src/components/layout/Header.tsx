// src/components/layout/Header.tsx
'use client'

import { useAuthStore } from '@/store/useAuthStore'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { LogOut } from 'lucide-react'
import { logoutUser } from '@/lib/firebase/authActions'

export default function Header() {
  const { user, clearAuth } = useAuthStore()
  const router = useRouter()

  const handleLogout = async () => {
    const result = await logoutUser()
    if (result.success) {
      clearAuth()
      router.push('/login')
    } else {
      // Hata durumunda kullanıcıya bilgi verilebilir.
      console.error('Logout failed:', result.error)
    }
  }

  return (
    <header className="sticky top-0 z-30 flex w-full bg-white shadow-md">
      <div className="flex flex-grow items-center justify-between px-4 py-4 md:px-6 2xl:px-11">
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Breadcrumb veya sayfa başlığı buraya eklenebilir */}
          <h1 className="text-lg font-semibold">Dashboard</h1>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-4">
            <span className="text-right">
              <span className="block text-sm font-medium text-black">
                {user?.displayName || user?.email}
              </span>
              <span className="block text-xs">
                {/* Rol bilgisi Firestore'dan çekildikten sonra burada gösterilecek */}
                Yönetici
              </span>
            </span>
            {/* Kullanıcı avatarı buraya eklenebilir */}
          </div>
          <Button
            variant="destructive"
            size="sm"
            onClick={handleLogout}
          >
            <LogOut className="mr-2 h-4 w-4" />
            Çıkış Yap
          </Button>
        </div>
      </div>
    </header>
  )
}
