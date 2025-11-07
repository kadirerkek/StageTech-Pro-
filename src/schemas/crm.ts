// src/schemas/crm.ts
import { z } from 'zod'

export const customerSchema = z.object({
  companyName: z.string().min(2, {
    message: 'Firma adı en az 2 karakter olmalıdır.',
  }),
  contactPerson: z.string().min(2, {
    message: 'Yetkili kişi adı en az 2 karakter olmalıdır.',
  }),
  email: z.string().email({
    message: 'Lütfen geçerli bir e-posta adresi girin.',
  }),
  phone: z.string().optional(),
  address: z.string().optional(),
})

export type CustomerFormData = z.infer<typeof customerSchema>
