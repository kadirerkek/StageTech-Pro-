// src/types/crm.ts
export interface Customer {
  id: string
  companyName: string
  contactPerson: string
  email: string
  phone?: string
  address?: string
  createdAt: Date
  updatedAt: Date
}

// İletişim kişileri için ayrı bir tip de tanımlanabilir.
export interface Contact {
  id: string;
  name: string;
  email: string;
  phone?: string;
  position?: string;
  customerId: string; // Hangi müşteriye ait olduğu
}
