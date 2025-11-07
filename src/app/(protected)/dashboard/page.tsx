// src/app/(protected)/dashboard/page.tsx
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { DollarSign, FolderKanban, ListChecks } from 'lucide-react'

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Dashboard</h1>

      {/* Stat Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Aktif Projeler
            </CardTitle>
            <FolderKanban className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">
              +2 son bir ayda
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Aylık Gelir
            </CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₺150,231.89</div>
            <p className="text-xs text-muted-foreground">
              Geçen aya göre +%20.1
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Onay Bekleyen Formlar
            </CardTitle>
            <ListChecks className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-muted-foreground">
              Acil işlem gerekiyor
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Placeholder for Charts and Recent Activities */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Proje İlerleme Durumu</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            {/* Chart placeholder */}
            <div className="h-80 w-full bg-gray-200 rounded-md flex items-center justify-center">
              <p className="text-gray-500">Grafik Alanı</p>
            </div>
          </CardContent>
        </Card>
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Son Aktiviteler</CardTitle>
          </CardHeader>
          <CardContent>
            {/* Activity list placeholder */}
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">Ahmet Yılmaz yeni bir sipariş formu oluşturdu.</p>
              <p className="text-sm text-muted-foreground">{'Stadyum Sahne Projesi'} onaylandı.</p>
              <p className="text-sm text-muted-foreground">Yeni müşteri eklendi: Vercel A.Ş.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
