// src/components/layout/Sidebar.tsx
'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Users,
  FolderKanban,
  FileText,
  DollarSign,
  Warehouse,
  Briefcase,
  BookUser,
  Settings,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const menuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/crm', label: 'Müşteri Yönetimi', icon: Users },
  { href: '/projects', label: 'Proje & Görev', icon: FolderKanban },
  { href: '/documents', label: 'Doküman Yönetimi', icon: FileText },
  { href: '/finance', label: 'Finans & Muhasebe', icon: DollarSign },
  { href: '/stock', label: 'Stok & Satın Alma', icon: Warehouse },
  { href: '/hr', label: 'İnsan Kaynakları', icon: Briefcase },
  { href: '/quality', label: 'Kalite Yönetimi', icon: BookUser },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 flex-shrink-0 bg-stagetech-antrasit text-white flex flex-col">
      <div className="h-16 flex items-center justify-center text-2xl font-bold">
        StageTech Pro
      </div>
      <nav className="flex-1 px-4 py-6">
        <ul>
          {menuItems.map(({ href, label, icon: Icon }) => (
            <li key={href}>
              <Link
                href={href}
                className={cn(
                  'flex items-center rounded-md px-3 py-2 text-sm font-medium transition-colors',
                  pathname.startsWith(href)
                    ? 'bg-stagetech-mavi text-white'
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                )}
              >
                <Icon className="mr-3 h-5 w-5" />
                <span>{label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="px-4 py-4 border-t border-gray-700">
        <Link
          href="/settings"
          className="flex items-center rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-gray-700 hover:text-white"
        >
          <Settings className="mr-3 h-5 w-5" />
          <span>Ayarlar</span>
        </Link>
      </div>
    </aside>
  )
}
