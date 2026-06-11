<template>
  <div class="flex h-full overflow-hidden">
    <!-- Customer List -->
    <div class="flex-1 flex flex-col overflow-hidden">
      <div class="px-6 py-4 border-b border-gray-200 bg-white flex items-center justify-between shrink-0">
        <div class="flex items-center gap-4">
          <h2 class="text-sm font-semibold text-gray-900">Customers</h2>
          <span class="text-xs text-gray-500">{{ filteredCustomers.length }} total</span>
        </div>
        <div class="flex items-center gap-3">
          <div class="relative">
            <UIcon name="i-lucide-search" class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
            <input
              v-model="search"
              type="text"
              placeholder="Search customers..."
              class="pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 w-56"
            />
          </div>
          <button
            @click="openForm()"
            class="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:opacity-90 cursor-pointer transition-opacity"
          >
            <UIcon name="i-lucide-plus" class="text-sm" />
            Add Customer
          </button>
        </div>
      </div>

      <!-- Summary -->
      <div class="px-6 py-4 grid grid-cols-3 gap-4 shrink-0 border-b border-gray-100 bg-gray-50">
        <div class="bg-white rounded-lg border border-gray-200 p-4">
          <p class="text-xs text-gray-500">Total Customers</p>
          <p class="text-xl font-semibold text-gray-900 mt-1">{{ customerList.length }}</p>
        </div>
        <div class="bg-white rounded-lg border border-gray-200 p-4">
          <p class="text-xs text-gray-500">Total Visits</p>
          <p class="text-xl font-semibold text-gray-900 mt-1">{{ totalVisits }}</p>
        </div>
        <div class="bg-white rounded-lg border border-gray-200 p-4">
          <p class="text-xs text-gray-500">Total Revenue</p>
          <p class="text-xl font-semibold text-gray-900 mt-1">{{ formatCurrency(totalRevenue) }}</p>
        </div>
      </div>

      <!-- Table -->
      <div class="flex-1 overflow-y-auto">
        <table class="w-full">
          <thead class="sticky top-0 bg-white border-b border-gray-200 z-10">
            <tr>
              <th class="text-left text-xs font-medium text-gray-500 px-6 py-3">Customer</th>
              <th class="text-left text-xs font-medium text-gray-500 px-4 py-3">Contact</th>
              <th class="text-left text-xs font-medium text-gray-500 px-4 py-3">Visits</th>
              <th class="text-left text-xs font-medium text-gray-500 px-4 py-3">Last Visit</th>
              <th class="text-right text-xs font-medium text-gray-500 px-6 py-3">Total Spent</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="customer in filteredCustomers"
              :key="customer.id"
              class="border-b border-gray-50 hover:bg-gray-50 cursor-pointer transition-colors"
              @click="selectedCustomer = customer"
            >
              <td class="px-6 py-4">
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold shrink-0" :style="{ backgroundColor: customer.avatarColor }">
                    {{ customer.name.charAt(0) }}
                  </div>
                  <div>
                    <p class="text-xs font-medium text-gray-900">{{ customer.name }}</p>
                    <p class="text-xs text-gray-500">Since {{ customer.joinedDate.slice(0, 7) }}</p>
                  </div>
                </div>
              </td>
              <td class="px-4 py-4">
                <p class="text-xs text-gray-600">{{ customer.phone }}</p>
                <p class="text-xs text-gray-400">{{ customer.email }}</p>
              </td>
              <td class="px-4 py-4">
                <div class="flex items-center gap-1">
                  <span class="text-xs font-semibold text-gray-900">{{ customer.totalVisits }}</span>
                  <span class="text-xs text-gray-500">visits</span>
                </div>
              </td>
              <td class="px-4 py-4 text-xs text-gray-600">{{ customer.lastVisit }}</td>
              <td class="px-6 py-4 text-right text-xs font-semibold text-gray-900">{{ formatCurrency(customer.totalSpent) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Customer Detail Sidebar -->
    <div v-if="selectedCustomer" class="w-80 bg-white border-l border-gray-200 flex flex-col overflow-hidden shrink-0">
      <div class="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
        <h3 class="text-sm font-semibold text-gray-900">Customer Profile</h3>
        <div class="flex items-center gap-2">
          <button @click="openForm(selectedCustomer)" class="text-gray-400 hover:text-primary-600 cursor-pointer transition-colors">
            <UIcon name="i-lucide-pencil" class="text-sm" />
          </button>
          <button @click="selectedCustomer = null" class="text-gray-400 hover:text-gray-600 cursor-pointer">
            <UIcon name="i-lucide-x" class="text-sm" />
          </button>
        </div>
      </div>

      <div class="flex-1 overflow-y-auto p-5 space-y-5">
        <!-- Avatar + Name -->
        <div class="flex flex-col items-center text-center py-2">
          <div class="w-16 h-16 rounded-full flex items-center justify-center text-white text-xl font-semibold mb-3" :style="{ backgroundColor: selectedCustomer.avatarColor }">
            {{ selectedCustomer.name.charAt(0) }}
          </div>
          <p class="text-base font-semibold text-gray-900">{{ selectedCustomer.name }}</p>
          <p class="text-xs text-gray-500 mt-1">Customer since {{ selectedCustomer.joinedDate.slice(0, 7) }}</p>
        </div>

        <!-- Stats -->
        <div class="grid grid-cols-2 gap-3">
          <div class="bg-primary-50 rounded-lg p-3 text-center">
            <p class="text-lg font-semibold text-primary-600">{{ selectedCustomer.totalVisits }}</p>
            <p class="text-xs text-gray-600">Total Visits</p>
          </div>
          <div class="bg-green-50 rounded-lg p-3 text-center">
            <p class="text-sm font-semibold text-green-600">{{ formatCurrency(selectedCustomer.totalSpent) }}</p>
            <p class="text-xs text-gray-600">Total Spent</p>
          </div>
        </div>

        <!-- Contact -->
        <div>
          <p class="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">Contact</p>
          <div class="space-y-2 text-xs">
            <div class="flex items-center gap-2">
              <UIcon name="i-lucide-phone" class="text-gray-400 shrink-0" />
              <span class="text-gray-700">{{ selectedCustomer.phone }}</span>
            </div>
            <div class="flex items-center gap-2">
              <UIcon name="i-lucide-mail" class="text-gray-400 shrink-0" />
              <span class="text-gray-700">{{ selectedCustomer.email }}</span>
            </div>
            <div class="flex items-center gap-2">
              <UIcon name="i-lucide-calendar" class="text-gray-400 shrink-0" />
              <span class="text-gray-700">Last visit: {{ selectedCustomer.lastVisit }}</span>
            </div>
          </div>
        </div>

        <!-- Notes -->
        <div v-if="selectedCustomer.notes">
          <p class="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">Notes</p>
          <p class="text-xs text-gray-700 bg-yellow-50 rounded-lg p-3 border border-yellow-100">{{ selectedCustomer.notes }}</p>
        </div>

        <!-- Recent Appointments -->
        <div>
          <p class="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">Recent Appointments</p>
          <div class="space-y-2">
            <div
              v-for="appt in getCustomerAppointments(selectedCustomer.id)"
              :key="appt.id"
              class="bg-gray-50 rounded-lg p-3"
            >
              <p class="text-xs font-medium text-gray-900">{{ appt.serviceName }}</p>
              <p class="text-xs text-gray-500 mt-0.5">{{ appt.date }} · {{ appt.staffName }}</p>
            </div>
            <p v-if="!getCustomerAppointments(selectedCustomer.id).length" class="text-xs text-gray-400">No appointments yet</p>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Customer Form -->
  <Teleport to="body">
    <div v-if="showForm" class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div class="fixed inset-0 bg-black/40" @click="showForm = false" />
      <div class="relative bg-white rounded-xl shadow-2xl w-full max-w-md p-6 z-10">
        <div class="flex items-center justify-between mb-5">
          <h3 class="text-lg font-semibold text-gray-900">{{ editingCustomer ? 'Edit Customer' : 'Add Customer' }}</h3>
          <button @click="showForm = false" class="text-gray-400 hover:text-gray-600 cursor-pointer">
            <UIcon name="i-lucide-x" />
          </button>
        </div>

        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
            <input v-model="form.name" type="text" placeholder="Customer name" class="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1.5">Phone</label>
              <input v-model="form.phone" type="text" placeholder="+62..." class="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
              <input v-model="form.email" type="email" placeholder="email@..." class="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
            </div>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1.5">Notes</label>
            <textarea v-model="form.notes" rows="3" placeholder="Any special notes..." class="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none" />
          </div>
        </div>

        <div class="flex gap-3 mt-6">
          <button @click="showForm = false" class="flex-1 px-4 py-2.5 border border-gray-300 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
            Cancel
          </button>
          <button @click="saveCustomer" class="flex-1 px-4 py-2.5 bg-primary-600 text-white text-sm font-medium rounded-lg hover:opacity-90 cursor-pointer transition-opacity">
            {{ editingCustomer ? 'Save Changes' : 'Add Customer' }}
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { mockCustomers, mockAppointments } from '~/data/mock'
import type { Customer } from '~/types'

definePageMeta({ layout: 'dashboard' })

const customerList = ref([...mockCustomers])
const selectedCustomer = ref<Customer | null>(null)
const showForm = ref(false)
const editingCustomer = ref<Customer | null>(null)
const search = ref('')

const defaultForm = () => ({
  name: '', phone: '', email: '', notes: '',
  avatarColor: '#a78bfa', totalVisits: 0,
  totalSpent: 0, lastVisit: '', joinedDate: '2026-06-11'
})

const form = ref(defaultForm())

const filteredCustomers = computed(() => {
  if (!search.value) return customerList.value
  const q = search.value.toLowerCase()
  return customerList.value.filter(c =>
    c.name.toLowerCase().includes(q) ||
    c.phone.includes(q) ||
    c.email.toLowerCase().includes(q)
  )
})

const totalVisits = computed(() => customerList.value.reduce((sum, c) => sum + c.totalVisits, 0))
const totalRevenue = computed(() => customerList.value.reduce((sum, c) => sum + c.totalSpent, 0))

function openForm(customer?: Customer) {
  editingCustomer.value = customer || null
  form.value = customer ? { ...customer } : defaultForm()
  showForm.value = true
}

function saveCustomer() {
  if (!form.value.name) return
  if (editingCustomer.value) {
    const idx = customerList.value.findIndex(c => c.id === editingCustomer.value!.id)
    if (idx !== -1) {
      customerList.value[idx] = { ...editingCustomer.value, ...form.value }
      if (selectedCustomer.value?.id === editingCustomer.value.id) {
        selectedCustomer.value = customerList.value[idx]
      }
    }
  } else {
    const colors = ['#a78bfa', '#34d399', '#f472b6', '#60a5fa', '#fb923c']
    customerList.value.push({
      id: customerList.value.length + 1,
      ...form.value,
      avatarColor: colors[customerList.value.length % colors.length] ?? '#a78bfa'
    })
  }
  showForm.value = false
}

function getCustomerAppointments(customerId: number) {
  return mockAppointments.filter(a => a.customerId === customerId).slice(0, 3)
}

function formatCurrency(amount: number) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(amount)
}
</script>
