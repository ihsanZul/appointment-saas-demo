<template>
  <div class="flex h-full overflow-hidden">
    <!-- Sales List -->
    <div class="flex-1 flex flex-col overflow-hidden">
      <div class="px-6 py-4 border-b border-gray-200 bg-white flex items-center justify-between shrink-0">
        <div class="flex items-center gap-4">
          <h2 class="text-sm font-semibold text-gray-900">All Sales</h2>
          <div class="flex gap-1">
            <button
              v-for="f in filters"
              :key="f.value"
              @click="activeFilter = f.value"
              class="text-xs px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
              :class="activeFilter === f.value ? 'bg-primary-600 text-white' : 'text-gray-600 hover:bg-gray-100'"
            >
              {{ f.label }}
            </button>
          </div>
        </div>
        <button
          @click="showCheckout = true"
          class="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:opacity-90 cursor-pointer transition-opacity"
        >
          <UIcon name="i-lucide-plus" class="text-sm" />
          New Sale
        </button>
      </div>

      <!-- Summary cards -->
      <div class="px-6 py-4 grid grid-cols-3 gap-4 shrink-0 border-b border-gray-100 bg-gray-50">
        <div class="bg-white rounded-lg border border-gray-200 p-4">
          <p class="text-xs text-gray-500">Total Revenue</p>
          <p class="text-xl font-semibold text-gray-900 mt-1">{{ formatCurrency(totalRevenue) }}</p>
        </div>
        <div class="bg-white rounded-lg border border-gray-200 p-4">
          <p class="text-xs text-gray-500">Total Transactions</p>
          <p class="text-xl font-semibold text-gray-900 mt-1">{{ filteredSales.length }}</p>
        </div>
        <div class="bg-white rounded-lg border border-gray-200 p-4">
          <p class="text-xs text-gray-500">Average Sale</p>
          <p class="text-xl font-semibold text-gray-900 mt-1">{{ formatCurrency(avgSale) }}</p>
        </div>
      </div>

      <!-- Sales table -->
      <div class="flex-1 overflow-y-auto">
        <table class="w-full">
          <thead class="sticky top-0 bg-white border-b border-gray-200 z-10">
            <tr>
              <th class="text-left text-xs font-medium text-gray-500 px-6 py-3">Invoice</th>
              <th class="text-left text-xs font-medium text-gray-500 px-4 py-3">Customer</th>
              <th class="text-left text-xs font-medium text-gray-500 px-4 py-3">Services</th>
              <th class="text-left text-xs font-medium text-gray-500 px-4 py-3">Date</th>
              <th class="text-left text-xs font-medium text-gray-500 px-4 py-3">Payment</th>
              <th class="text-left text-xs font-medium text-gray-500 px-4 py-3">Status</th>
              <th class="text-right text-xs font-medium text-gray-500 px-6 py-3">Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="sale in filteredSales"
              :key="sale.id"
              class="border-b border-gray-50 hover:bg-gray-50 cursor-pointer transition-colors"
              @click="selectedSale = sale"
            >
              <td class="px-6 py-4 text-xs text-gray-500">{{ sale.invoiceNumber }}</td>
              <td class="px-4 py-4">
                <div class="flex items-center gap-2">
                  <div class="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-semibold shrink-0" :style="{ backgroundColor: getCustomerColor(sale.customerId) }">
                    {{ sale.customerName.charAt(0) }}
                  </div>
                  <span class="text-xs font-medium text-gray-900">{{ sale.customerName }}</span>
                </div>
              </td>
              <td class="px-4 py-4 text-xs text-gray-600 max-w-[200px]">
                <p class="truncate">{{ sale.items.map(i => i.serviceName).join(', ') }}</p>
              </td>
              <td class="px-4 py-4 text-xs text-gray-600">{{ sale.date }}</td>
              <td class="px-4 py-4">
                <span class="text-xs px-2 py-1 rounded-full uppercase" :class="paymentBadge(sale.paymentMethod)">
                  {{ sale.paymentMethod }}
                </span>
              </td>
              <td class="px-4 py-4">
                <span class="text-xs px-2 py-1 rounded-full" :class="sale.status === 'paid' ? 'bg-green-50 text-green-600' : 'bg-yellow-50 text-yellow-600'">
                  {{ sale.status }}
                </span>
              </td>
              <td class="px-6 py-4 text-right text-sm font-semibold text-gray-900">{{ formatCurrency(sale.total) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Sale Detail Sidebar -->
    <div v-if="selectedSale" class="w-80 bg-white border-l border-gray-200 flex flex-col overflow-hidden shrink-0">
      <div class="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
        <h3 class="text-sm font-semibold text-gray-900">Invoice Detail</h3>
        <button @click="selectedSale = null" class="text-gray-400 hover:text-gray-600 cursor-pointer">
          <UIcon name="i-lucide-x" class="text-sm" />
        </button>
      </div>
      <div class="flex-1 overflow-y-auto p-5 space-y-5">
        <!-- Customer -->
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-semibold" :style="{ backgroundColor: getCustomerColor(selectedSale.customerId) }">
            {{ selectedSale.customerName.charAt(0) }}
          </div>
          <div>
            <p class="text-sm font-semibold text-gray-900">{{ selectedSale.customerName }}</p>
            <p class="text-xs text-gray-500">{{ selectedSale.invoiceNumber }}</p>
          </div>
        </div>

        <!-- Items -->
        <div>
          <p class="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">Services</p>
          <div class="space-y-2">
            <div v-for="item in selectedSale.items" :key="item.serviceId" class="flex items-center justify-between py-2 border-b border-gray-50">
              <div>
                <p class="text-xs font-medium text-gray-900">{{ item.serviceName }}</p>
                <p class="text-xs text-gray-500">{{ item.staffName }} · {{ item.duration }}min</p>
              </div>
              <p class="text-xs font-semibold text-gray-900">{{ formatCurrency(item.price) }}</p>
            </div>
          </div>
        </div>

        <!-- Total -->
        <div class="bg-gray-50 rounded-lg p-4 space-y-2">
          <div class="flex justify-between text-xs text-gray-600">
            <span>Subtotal</span>
            <span>{{ formatCurrency(selectedSale.subtotal) }}</span>
          </div>
          <div class="flex justify-between text-sm font-semibold text-gray-900 pt-2 border-t border-gray-200">
            <span>Total</span>
            <span>{{ formatCurrency(selectedSale.total) }}</span>
          </div>
        </div>

        <!-- Payment info -->
        <div class="space-y-2 text-xs">
          <div class="flex justify-between">
            <span class="text-gray-500">Payment Method</span>
            <span class="font-medium uppercase text-gray-900">{{ selectedSale.paymentMethod }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-500">Date</span>
            <span class="font-medium text-gray-900">{{ selectedSale.date }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-500">Status</span>
            <span class="font-medium text-green-600 capitalize">{{ selectedSale.status }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Checkout Modal -->
  <Teleport to="body">
    <div v-if="showCheckout" class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div class="fixed inset-0 bg-black/40" @click="showCheckout = false" />
      <div class="relative bg-white rounded-xl shadow-2xl w-full max-w-lg p-6 z-10 max-h-[90vh] overflow-y-auto">
        <div class="flex items-center justify-between mb-5">
          <h3 class="text-lg font-semibold text-gray-900">New Sale</h3>
          <button @click="showCheckout = false" class="text-gray-400 hover:text-gray-600 cursor-pointer">
            <UIcon name="i-lucide-x" />
          </button>
        </div>

        <!-- Customer -->
        <div class="mb-4">
          <label class="block text-sm font-medium text-gray-700 mb-1.5">Customer</label>
          <select v-model="checkout.customerId" class="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500">
            <option value="">Select customer...</option>
            <option v-for="c in customers" :key="c.id" :value="c.id">{{ c.name }}</option>
          </select>
        </div>

        <!-- Services -->
        <div class="mb-4">
          <div class="flex items-center justify-between mb-1.5">
            <label class="text-sm font-medium text-gray-700">Services</label>
            <button @click="addServiceLine" class="text-xs text-primary-600 hover:text-primary-700 cursor-pointer">+ Add service</button>
          </div>
          <div v-for="(line, i) in checkout.lines" :key="i" class="flex gap-2 mb-2">
            <select v-model="line.serviceId" class="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500">
              <option value="">Service...</option>
              <option v-for="s in services" :key="s.id" :value="s.id">{{ s.name }}</option>
            </select>
            <select v-model="line.staffId" class="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500">
              <option value="">Staff...</option>
              <option v-for="s in staff" :key="s.id" :value="s.id">{{ s.name }}</option>
            </select>
            <button v-if="checkout.lines.length > 1" @click="removeServiceLine(i)" class="text-gray-400 hover:text-red-500 cursor-pointer transition-colors">
              <UIcon name="i-lucide-trash-2" class="text-sm" />
            </button>
          </div>
        </div>

        <!-- Payment Method -->
        <div class="mb-5">
          <label class="block text-sm font-medium text-gray-700 mb-1.5">Payment Method</label>
          <div class="grid grid-cols-4 gap-2">
            <button
              v-for="method in paymentMethods"
              :key="method.value"
              @click="checkout.paymentMethod = method.value"
              class="py-2.5 border rounded-lg text-xs font-medium transition-colors cursor-pointer"
              :class="checkout.paymentMethod === method.value ? 'border-primary-500 bg-primary-50 text-primary-600' : 'border-gray-200 text-gray-600 hover:border-gray-300'"
            >
              <UIcon :name="method.icon" class="block mx-auto mb-1" />
              {{ method.label }}
            </button>
          </div>
        </div>

        <!-- Total Preview -->
        <div class="bg-gray-50 rounded-lg p-4 mb-5">
          <div class="flex justify-between text-sm font-semibold text-gray-900">
            <span>Total</span>
            <span>{{ formatCurrency(checkoutTotal) }}</span>
          </div>
        </div>

        <div class="flex gap-3">
          <button @click="showCheckout = false" class="flex-1 px-4 py-2.5 border border-gray-300 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
            Cancel
          </button>
          <button @click="completeSale" class="flex-1 px-4 py-2.5 bg-gray-900 text-white text-sm font-medium rounded-lg hover:opacity-90 cursor-pointer transition-opacity">
            Complete Sale
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { mockSales, mockCustomers, mockServices, mockStaff } from '~/data/mock'
import type { Sale } from '~/types'

definePageMeta({ layout: 'dashboard' })

const sales = ref([...mockSales])
const selectedSale = ref<Sale | null>(null)
const activeFilter = ref('all')
const showCheckout = ref(false)
const customers = mockCustomers
const services = mockServices
const staff = mockStaff.filter(s => s.isActive)

const checkout = ref({
  customerId: '' as string | number,
  lines: [{ serviceId: '' as string | number, staffId: '' as string | number }],
  paymentMethod: 'cash'
})

const filters = [
  { label: 'All', value: 'all' },
  { label: 'Paid', value: 'paid' },
  { label: 'Pending', value: 'pending' }
]

const paymentMethods = [
  { label: 'Cash', value: 'cash', icon: 'i-lucide-banknote' },
  { label: 'Transfer', value: 'transfer', icon: 'i-lucide-building-2' },
  { label: 'QRIS', value: 'qris', icon: 'i-lucide-qr-code' },
  { label: 'Card', value: 'card', icon: 'i-lucide-credit-card' }
]

const filteredSales = computed(() => {
  if (activeFilter.value === 'all') return sales.value
  return sales.value.filter(s => s.status === activeFilter.value)
})

const totalRevenue = computed(() => filteredSales.value.filter(s => s.status === 'paid').reduce((sum, s) => sum + s.total, 0))
const avgSale = computed(() => filteredSales.value.length ? Math.round(totalRevenue.value / filteredSales.value.length) : 0)

const checkoutTotal = computed(() => {
  return checkout.value.lines.reduce((sum, line) => {
    const svc = services.find(s => s.id === Number(line.serviceId))
    return sum + (svc?.price || 0)
  }, 0)
})

function addServiceLine() {
  checkout.value.lines.push({ serviceId: '', staffId: '' })
}

function removeServiceLine(i: number) {
  checkout.value.lines.splice(i, 1)
}

function completeSale() {
  if (!checkout.value.customerId) return
  const customer = customers.find(c => c.id === Number(checkout.value.customerId))!
  const items = checkout.value.lines
    .filter(l => l.serviceId)
    .map(l => {
      const svc = services.find(s => s.id === Number(l.serviceId))!
      const stf = staff.find(s => s.id === Number(l.staffId))
      return { serviceId: svc.id, serviceName: svc.name, staffName: stf?.name || '', price: svc.price, duration: svc.duration }
    })

  sales.value.unshift({
    id: sales.value.length + 1,
    invoiceNumber: `INV-2026-00${sales.value.length + 1}`,
    customerId: customer.id,
    customerName: customer.name,
    items,
    subtotal: checkoutTotal.value,
    total: checkoutTotal.value,
    paymentMethod: checkout.value.paymentMethod as Sale['paymentMethod'],
    status: 'paid',
    date: '2026-06-11',
    staffName: items[0]?.staffName || ''
  })

  showCheckout.value = false
  checkout.value = { customerId: '', lines: [{ serviceId: '', staffId: '' }], paymentMethod: 'cash' }
}

function formatCurrency(amount: number) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(amount)
}

function getCustomerColor(id: number) {
  return mockCustomers.find(c => c.id === id)?.avatarColor || '#a78bfa'
}

function paymentBadge(method: string) {
  const map: Record<string, string> = {
    cash: 'bg-green-50 text-green-600',
    transfer: 'bg-blue-50 text-blue-600',
    qris: 'bg-purple-50 text-purple-600',
    card: 'bg-orange-50 text-orange-600'
  }
  return map[method] || 'bg-gray-100 text-gray-600'
}
</script>
