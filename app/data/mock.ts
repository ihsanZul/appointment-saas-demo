import type { Customer, Staff, Service, Appointment, Sale } from '~/types'

export const mockCustomers: Customer[] = [
  { id: 1, name: 'Sarah Putri', phone: '+62 812-1234-5678', email: 'sarah@email.com', totalVisits: 12, totalSpent: 1850000, lastVisit: '2026-06-08', joinedDate: '2025-01-15', notes: 'Prefers weekend appointments', avatarColor: '#a78bfa' },
  { id: 2, name: 'Budi Santoso', phone: '+62 813-2345-6789', email: 'budi@email.com', totalVisits: 8, totalSpent: 960000, lastVisit: '2026-06-05', joinedDate: '2025-03-20', notes: '', avatarColor: '#34d399' },
  { id: 3, name: 'Maya Dewi', phone: '+62 814-3456-7890', email: 'maya@email.com', totalVisits: 24, totalSpent: 3600000, lastVisit: '2026-06-10', joinedDate: '2024-11-01', notes: 'VIP customer, always on time', avatarColor: '#f472b6' },
  { id: 4, name: 'Rizky Pratama', phone: '+62 815-4567-8901', email: 'rizky@email.com', totalVisits: 5, totalSpent: 450000, lastVisit: '2026-05-28', joinedDate: '2025-05-10', notes: '', avatarColor: '#60a5fa' },
  { id: 5, name: 'Anita Lestari', phone: '+62 816-5678-9012', email: 'anita@email.com', totalVisits: 16, totalSpent: 2240000, lastVisit: '2026-06-09', joinedDate: '2025-02-14', notes: 'Allergic to certain hair products', avatarColor: '#fb923c' },
  { id: 6, name: 'Doni Wijaya', phone: '+62 817-6789-0123', email: 'doni@email.com', totalVisits: 3, totalSpent: 210000, lastVisit: '2026-05-20', joinedDate: '2026-04-01', notes: '', avatarColor: '#22d3ee' },
  { id: 7, name: 'Fitri Handayani', phone: '+62 818-7890-1234', email: 'fitri@email.com', totalVisits: 19, totalSpent: 2850000, lastVisit: '2026-06-07', joinedDate: '2024-12-05', notes: '', avatarColor: '#e879f9' },
  { id: 8, name: 'Hendra Kurniawan', phone: '+62 819-8901-2345', email: 'hendra@email.com', totalVisits: 7, totalSpent: 630000, lastVisit: '2026-06-01', joinedDate: '2025-06-15', notes: '', avatarColor: '#4ade80' }
]

export const mockStaff: Staff[] = [
  { id: 1, name: 'Rina Susanti', role: 'Senior Stylist', phone: '+62 821-1111-2222', email: 'rina@salon.com', avatarColor: '#a78bfa', isActive: true, workDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], startTime: '09:00', endTime: '18:00' },
  { id: 2, name: 'Andi Wijaya', role: 'Hair Colorist', phone: '+62 821-2222-3333', email: 'andi@salon.com', avatarColor: '#34d399', isActive: true, workDays: ['Mon', 'Tue', 'Thu', 'Fri', 'Sat'], startTime: '10:00', endTime: '19:00' },
  { id: 3, name: 'Dewi Rahayu', role: 'Nail Technician', phone: '+62 821-3333-4444', email: 'dewi@salon.com', avatarColor: '#f472b6', isActive: true, workDays: ['Tue', 'Wed', 'Thu', 'Fri', 'Sat'], startTime: '09:00', endTime: '17:00' },
  { id: 4, name: 'Fajar Nugroho', role: 'Massage Therapist', phone: '+62 821-4444-5555', email: 'fajar@salon.com', avatarColor: '#60a5fa', isActive: true, workDays: ['Mon', 'Wed', 'Fri', 'Sat', 'Sun'], startTime: '08:00', endTime: '16:00' },
  { id: 5, name: 'Siti Marlena', role: 'Junior Stylist', phone: '+62 821-5555-6666', email: 'siti@salon.com', avatarColor: '#fb923c', isActive: false, workDays: ['Mon', 'Tue', 'Wed', 'Thu'], startTime: '09:00', endTime: '17:00' }
]

export const mockServices: Service[] = [
  { id: 1, name: 'Haircut & Blow Dry', category: 'Hair', duration: 60, price: 150000, description: 'Full haircut with blow dry finish' },
  { id: 2, name: 'Hair Coloring', category: 'Hair', duration: 120, price: 350000, description: 'Full hair color treatment' },
  { id: 3, name: 'Balayage', category: 'Hair', duration: 180, price: 650000, description: 'Hand-painted highlights for a natural look' },
  { id: 4, name: 'Manicure', category: 'Nails', duration: 45, price: 80000, description: 'Classic manicure with nail shaping and polish' },
  { id: 5, name: 'Pedicure', category: 'Nails', duration: 60, price: 100000, description: 'Full foot care and nail treatment' },
  { id: 6, name: 'Full Body Massage', category: 'Spa', duration: 90, price: 250000, description: 'Relaxing full body massage' },
  { id: 7, name: 'Facial Treatment', category: 'Spa', duration: 75, price: 200000, description: 'Deep cleansing facial with mask' },
  { id: 8, name: 'Hair Treatment', category: 'Hair', duration: 90, price: 200000, description: 'Deep conditioning and keratin treatment' }
]

export const mockAppointments: Appointment[] = [
  { id: 1, customerId: 1, customerName: 'Sarah Putri', staffId: 1, staffName: 'Rina Susanti', serviceId: 1, serviceName: 'Haircut & Blow Dry', serviceDuration: 60, date: '2026-06-11', startTime: '09:00', endTime: '10:00', status: 'confirmed', price: 150000, notes: '' },
  { id: 2, customerId: 3, customerName: 'Maya Dewi', staffId: 2, staffName: 'Andi Wijaya', serviceId: 2, serviceName: 'Hair Coloring', serviceDuration: 120, date: '2026-06-11', startTime: '10:00', endTime: '12:00', status: 'confirmed', price: 350000, notes: 'Dark brown color' },
  { id: 3, customerId: 5, customerName: 'Anita Lestari', staffId: 3, staffName: 'Dewi Rahayu', serviceId: 4, serviceName: 'Manicure', serviceDuration: 45, date: '2026-06-11', startTime: '11:00', endTime: '11:45', status: 'pending', price: 80000, notes: '' },
  { id: 4, customerId: 2, customerName: 'Budi Santoso', staffId: 4, staffName: 'Fajar Nugroho', serviceId: 6, serviceName: 'Full Body Massage', serviceDuration: 90, date: '2026-06-11', startTime: '13:00', endTime: '14:30', status: 'confirmed', price: 250000, notes: '' },
  { id: 5, customerId: 7, customerName: 'Fitri Handayani', staffId: 1, staffName: 'Rina Susanti', serviceId: 3, serviceName: 'Balayage', serviceDuration: 180, date: '2026-06-11', startTime: '14:00', endTime: '17:00', status: 'confirmed', price: 650000, notes: 'Ash blonde requested' },
  { id: 6, customerId: 4, customerName: 'Rizky Pratama', staffId: 4, staffName: 'Fajar Nugroho', serviceId: 7, serviceName: 'Facial Treatment', serviceDuration: 75, date: '2026-06-12', startTime: '09:00', endTime: '10:15', status: 'pending', price: 200000, notes: '' },
  { id: 7, customerId: 8, customerName: 'Hendra Kurniawan', staffId: 2, staffName: 'Andi Wijaya', serviceId: 8, serviceName: 'Hair Treatment', serviceDuration: 90, date: '2026-06-12', startTime: '11:00', endTime: '12:30', status: 'confirmed', price: 200000, notes: '' },
  { id: 8, customerId: 6, customerName: 'Doni Wijaya', staffId: 3, staffName: 'Dewi Rahayu', serviceId: 5, serviceName: 'Pedicure', serviceDuration: 60, date: '2026-06-13', startTime: '10:00', endTime: '11:00', status: 'pending', price: 100000, notes: '' }
]

export const mockSales: Sale[] = [
  { id: 1, invoiceNumber: 'INV-2026-001', customerId: 3, customerName: 'Maya Dewi', items: [{ serviceId: 2, serviceName: 'Hair Coloring', staffName: 'Andi Wijaya', price: 350000, duration: 120 }], subtotal: 350000, total: 350000, paymentMethod: 'qris', status: 'paid', date: '2026-06-10', staffName: 'Andi Wijaya' },
  { id: 2, invoiceNumber: 'INV-2026-002', customerId: 1, customerName: 'Sarah Putri', items: [{ serviceId: 1, serviceName: 'Haircut & Blow Dry', staffName: 'Rina Susanti', price: 150000, duration: 60 }, { serviceId: 4, serviceName: 'Manicure', staffName: 'Dewi Rahayu', price: 80000, duration: 45 }], subtotal: 230000, total: 230000, paymentMethod: 'cash', status: 'paid', date: '2026-06-09', staffName: 'Rina Susanti' },
  { id: 3, invoiceNumber: 'INV-2026-003', customerId: 5, customerName: 'Anita Lestari', items: [{ serviceId: 6, serviceName: 'Full Body Massage', staffName: 'Fajar Nugroho', price: 250000, duration: 90 }], subtotal: 250000, total: 250000, paymentMethod: 'transfer', status: 'paid', date: '2026-06-09', staffName: 'Fajar Nugroho' },
  { id: 4, invoiceNumber: 'INV-2026-004', customerId: 7, customerName: 'Fitri Handayani', items: [{ serviceId: 3, serviceName: 'Balayage', staffName: 'Rina Susanti', price: 650000, duration: 180 }], subtotal: 650000, total: 650000, paymentMethod: 'qris', status: 'paid', date: '2026-06-08', staffName: 'Rina Susanti' },
  { id: 5, invoiceNumber: 'INV-2026-005', customerId: 2, customerName: 'Budi Santoso', items: [{ serviceId: 7, serviceName: 'Facial Treatment', staffName: 'Fajar Nugroho', price: 200000, duration: 75 }], subtotal: 200000, total: 200000, paymentMethod: 'cash', status: 'paid', date: '2026-06-07', staffName: 'Fajar Nugroho' },
  { id: 6, invoiceNumber: 'INV-2026-006', customerId: 4, customerName: 'Rizky Pratama', items: [{ serviceId: 1, serviceName: 'Haircut & Blow Dry', staffName: 'Rina Susanti', price: 150000, duration: 60 }], subtotal: 150000, total: 150000, paymentMethod: 'cash', status: 'paid', date: '2026-06-06', staffName: 'Rina Susanti' }
]

export const mockDashboardStats = {
  totalRevenue: 8750000,
  totalAppointments: 142,
  newCustomers: 18,
  activeStaff: 4,
  revenueGrowth: 12.5,
  appointmentsGrowth: 8.3,
  customersGrowth: 22.2
}
