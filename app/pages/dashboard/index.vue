<template>
  <div class="p-6 space-y-6">
    <!-- Stats Row -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div
        v-for="stat in stats"
        :key="stat.label"
        class="bg-white rounded-xl border border-gray-200 p-5"
      >
        <div class="flex items-center justify-between mb-3">
          <div class="w-10 h-10 rounded-lg flex items-center justify-center" :class="stat.bgColor">
            <UIcon :name="stat.icon" class="text-base" :class="stat.iconColor" />
          </div>
          <span
            class="text-xs font-medium px-2 py-1 rounded-full"
            :class="stat.growth >= 0 ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'"
          >
            {{ stat.growth >= 0 ? '+' : '' }}{{ stat.growth }}%
          </span>
        </div>
        <p class="text-2xl font-semibold text-gray-900">{{ stat.value }}</p>
        <p class="text-sm text-gray-500 mt-0.5">{{ stat.label }}</p>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Today's Appointments -->
      <div class="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-5">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-sm font-semibold text-gray-900">Today's Appointments</h2>
          <NuxtLink to="/dashboard/calendar" class="text-xs text-primary-600 hover:text-primary-700 cursor-pointer">
            View calendar →
          </NuxtLink>
        </div>
        <div class="space-y-3">
          <div
            v-for="appt in todayAppointments"
            :key="appt.id"
            class="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div class="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-semibold shrink-0" :style="{ backgroundColor: getCustomerColor(appt.customerId) }">
              {{ appt.customerName.charAt(0) }}
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-medium text-gray-900">{{ appt.customerName }}</p>
              <p class="text-xs text-gray-500">{{ appt.serviceName }} · {{ appt.staffName }}</p>
            </div>
            <div class="text-right shrink-0">
              <p class="text-xs font-medium text-gray-900">{{ appt.startTime }}</p>
              <span
                class="text-xs px-2 py-0.5 rounded-full"
                :class="appt.status === 'confirmed' ? 'bg-green-50 text-green-600' : 'bg-yellow-50 text-yellow-600'"
              >
                {{ appt.status }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Actions + Top Services -->
      <div class="space-y-4">
        <div class="bg-white rounded-xl border border-gray-200 p-5">
          <h2 class="text-sm font-semibold text-gray-900 mb-3">Quick Actions</h2>
          <div class="grid grid-cols-2 gap-2">
            <NuxtLink
              v-for="action in quickActions"
              :key="action.label"
              :to="action.path"
              class="flex flex-col items-center gap-2 p-3 rounded-lg border border-gray-100 hover:border-primary-200 hover:bg-primary-50 transition-colors cursor-pointer text-center"
            >
              <div class="w-8 h-8 bg-primary-50 rounded-lg flex items-center justify-center">
                <UIcon :name="action.icon" class="text-primary-600 text-sm" />
              </div>
              <span class="text-xs text-gray-700 leading-tight">{{ action.label }}</span>
            </NuxtLink>
          </div>
        </div>

        <div class="bg-white rounded-xl border border-gray-200 p-5">
          <h2 class="text-sm font-semibold text-gray-900 mb-3">Top Services</h2>
          <div class="space-y-3">
            <div v-for="(service, i) in topServices" :key="service.name" class="flex items-center gap-3">
              <span class="text-xs text-gray-400 w-4">{{ i + 1 }}</span>
              <div class="flex-1 min-w-0">
                <p class="text-xs font-medium text-gray-900 truncate">{{ service.name }}</p>
                <div class="mt-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div class="h-full bg-primary-500 rounded-full" :style="{ width: service.pct + '%' }" />
                </div>
              </div>
              <span class="text-xs text-gray-500 shrink-0">{{ service.count }}x</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Recent Sales -->
    <div class="bg-white rounded-xl border border-gray-200 p-5">
      <div class="flex items-center justify-between mb-4">
        <h2 class="text-sm font-semibold text-gray-900">Recent Sales</h2>
        <NuxtLink to="/dashboard/sales" class="text-xs text-primary-600 hover:text-primary-700 cursor-pointer">
          View all →
        </NuxtLink>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-gray-100">
              <th class="text-left text-xs font-medium text-gray-500 pb-3">Invoice</th>
              <th class="text-left text-xs font-medium text-gray-500 pb-3">Customer</th>
              <th class="text-left text-xs font-medium text-gray-500 pb-3">Service</th>
              <th class="text-left text-xs font-medium text-gray-500 pb-3">Payment</th>
              <th class="text-right text-xs font-medium text-gray-500 pb-3">Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="sale in recentSales" :key="sale.id" class="border-b border-gray-50 hover:bg-gray-50 transition-colors">
              <td class="py-3 text-xs text-gray-500">{{ sale.invoiceNumber }}</td>
              <td class="py-3">
                <span class="text-xs font-medium text-gray-900">{{ sale.customerName }}</span>
              </td>
              <td class="py-3 text-xs text-gray-600">{{ sale.items[0]?.serviceName }}</td>
              <td class="py-3">
                <span class="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-600 uppercase">{{ sale.paymentMethod }}</span>
              </td>
              <td class="py-3 text-right text-xs font-semibold text-gray-900">{{ formatCurrency(sale.total) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { mockAppointments, mockSales, mockCustomers, mockDashboardStats } from '~/data/mock'

definePageMeta({ layout: 'dashboard' })

const stats = [
  { label: 'Revenue This Month', value: formatCurrency(mockDashboardStats.totalRevenue), growth: mockDashboardStats.revenueGrowth, icon: 'i-lucide-banknote', bgColor: 'bg-green-50', iconColor: 'text-green-600' },
  { label: 'Appointments', value: mockDashboardStats.totalAppointments, growth: mockDashboardStats.appointmentsGrowth, icon: 'i-lucide-calendar-check', bgColor: 'bg-primary-50', iconColor: 'text-primary-600' },
  { label: 'New Customers', value: mockDashboardStats.newCustomers, growth: mockDashboardStats.customersGrowth, icon: 'i-lucide-user-plus', bgColor: 'bg-blue-50', iconColor: 'text-blue-600' },
  { label: 'Active Staff', value: mockDashboardStats.activeStaff, growth: 0, icon: 'i-lucide-users', bgColor: 'bg-orange-50', iconColor: 'text-orange-600' }
]

const todayAppointments = mockAppointments.filter(a => a.date === '2026-06-11')

const quickActions = [
  { label: 'New Booking', path: '/dashboard/calendar', icon: 'i-lucide-calendar-plus' },
  { label: 'New Sale', path: '/dashboard/sales', icon: 'i-lucide-plus-circle' },
  { label: 'Add Customer', path: '/dashboard/customers', icon: 'i-lucide-user-plus' },
  { label: 'View Staff', path: '/dashboard/staff', icon: 'i-lucide-users' }
]

const topServices = [
  { name: 'Haircut & Blow Dry', count: 42, pct: 100 },
  { name: 'Hair Coloring', count: 28, pct: 67 },
  { name: 'Full Body Massage', count: 21, pct: 50 },
  { name: 'Facial Treatment', count: 18, pct: 43 }
]

const recentSales = mockSales.slice(0, 5)

function formatCurrency(amount: number) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(amount)
}

function getCustomerColor(id: number) {
  const customer = mockCustomers.find(c => c.id === id)
  return customer?.avatarColor || '#a78bfa'
}
</script>
