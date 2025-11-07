// src/app/(protected)/crm/page.tsx
import { getCustomers } from '@/lib/firebase/crmActions'
import { CustomerClient } from './client-components'
import { Customer } from '@/types/crm'

export default async function CrmPage() {
  const { data: customers, error } = await getCustomers()

  if (error) {
    console.error(error)
    return <div>Müşteri verileri yüklenirken bir hata oluştu.</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Müşteri Yönetimi</h1>
      </div>
      <CustomerClient initialData={customers || []} />
    </div>
  )
}
