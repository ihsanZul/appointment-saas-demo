export interface Customer {
  id: number
  name: string
  phone: string
  email: string
  totalVisits: number
  totalSpent: number
  lastVisit: string
  joinedDate: string
  notes: string
  avatarColor: string
}

export interface Staff {
  id: number
  name: string
  role: string
  phone: string
  email: string
  avatarColor: string
  isActive: boolean
  workDays: string[]
  startTime: string
  endTime: string
}

export interface Service {
  id: number
  name: string
  category: string
  duration: number
  price: number
  description: string
}

export interface Appointment {
  id: number
  customerId: number
  customerName: string
  staffId: number
  staffName: string
  serviceId: number
  serviceName: string
  serviceDuration: number
  date: string
  startTime: string
  endTime: string
  status: 'confirmed' | 'pending' | 'completed' | 'cancelled'
  price: number
  notes: string
}

export interface SaleItem {
  serviceId: number
  serviceName: string
  staffName: string
  price: number
  duration: number
}

export interface Sale {
  id: number
  invoiceNumber: string
  customerId: number
  customerName: string
  items: SaleItem[]
  subtotal: number
  total: number
  paymentMethod: 'cash' | 'transfer' | 'qris' | 'card'
  status: 'paid' | 'pending' | 'cancelled'
  date: string
  staffName: string
}

export interface DashboardStats {
  totalRevenue: number
  totalAppointments: number
  newCustomers: number
  activeStaff: number
  revenueGrowth: number
  appointmentsGrowth: number
  customersGrowth: number
}
