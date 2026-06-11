<template>
  <div class="flex h-full overflow-hidden">
    <!-- Calendar Grid -->
    <div class="flex-1 flex flex-col overflow-hidden">
      <!-- Toolbar -->
      <div class="px-6 py-4 border-b border-gray-200 bg-white flex items-center justify-between shrink-0">
        <div class="flex items-center gap-3">
          <button @click="prevWeek" class="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 cursor-pointer transition-colors">
            <UIcon name="i-lucide-chevron-left" class="text-gray-600 text-sm" />
          </button>
          <button @click="nextWeek" class="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 cursor-pointer transition-colors">
            <UIcon name="i-lucide-chevron-right" class="text-gray-600 text-sm" />
          </button>
          <h2 class="text-sm font-semibold text-gray-900">{{ weekRangeLabel }}</h2>
          <button @click="goToToday" class="text-xs px-3 py-1.5 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors text-gray-600">
            Today
          </button>
        </div>
        <button
          @click="showBookingForm = true"
          class="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:opacity-90 transition-opacity cursor-pointer"
        >
          <UIcon name="i-lucide-plus" class="text-sm" />
          New Booking
        </button>
      </div>

      <!-- Week View -->
      <div class="flex-1 overflow-auto">
        <div class="min-w-[700px]">
          <!-- Day headers -->
          <div class="grid border-b border-gray-200 bg-white sticky top-0 z-10" :style="{ gridTemplateColumns: '64px repeat(7, 1fr)' }">
            <div class="h-12" />
            <div
              v-for="day in weekDays"
              :key="day.date"
              class="h-12 flex flex-col items-center justify-center border-l border-gray-100 text-center"
              :class="day.isToday ? 'bg-primary-50' : ''"
            >
              <span class="text-xs text-gray-500">{{ day.dayName }}</span>
              <span
                class="text-sm font-semibold mt-0.5 w-7 h-7 flex items-center justify-center rounded-full"
                :class="day.isToday ? 'bg-primary-600 text-white' : 'text-gray-900'"
              >
                {{ day.dayNum }}
              </span>
            </div>
          </div>

          <!-- Time grid -->
          <div class="relative">
            <div v-for="hour in hours" :key="hour" class="grid" :style="{ gridTemplateColumns: '64px repeat(7, 1fr)', height: '64px' }">
              <div class="flex items-start pt-1 pr-3 text-right">
                <span class="text-xs text-gray-400 w-full">{{ formatHour(hour) }}</span>
              </div>
              <div
                v-for="day in weekDays"
                :key="day.date"
                class="border-l border-t border-gray-100 relative"
                :class="day.isToday ? 'bg-primary-50/30' : ''"
              />
            </div>

            <!-- Appointment blocks -->
            <div
              v-for="appt in visibleAppointments"
              :key="appt.id"
              class="absolute rounded-lg px-2 py-1 text-xs cursor-pointer hover:opacity-90 transition-opacity overflow-hidden z-10"
              :style="getApptStyle(appt)"
              @click="selectedAppt = appt"
            >
              <p class="font-semibold leading-tight truncate">{{ appt.customerName }}</p>
              <p class="opacity-80 truncate">{{ appt.serviceName }}</p>
              <p class="opacity-70">{{ appt.startTime }} · {{ appt.staffName }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Right Panel: Appointment Detail or List -->
    <div class="w-72 bg-white border-l border-gray-200 flex flex-col overflow-hidden shrink-0">
      <div class="px-4 py-4 border-b border-gray-100">
        <h3 class="text-sm font-semibold text-gray-900">This Week</h3>
        <p class="text-xs text-gray-500 mt-0.5">{{ weekAppointments.length }} appointments</p>
      </div>

      <!-- Selected appointment detail -->
      <div v-if="selectedAppt" class="p-4 border-b border-gray-100 bg-primary-50">
        <div class="flex items-center justify-between mb-3">
          <span class="text-xs font-semibold text-primary-700">Appointment Detail</span>
          <button @click="selectedAppt = null" class="text-gray-400 hover:text-gray-600 cursor-pointer">
            <UIcon name="i-lucide-x" class="text-sm" />
          </button>
        </div>
        <div class="space-y-2">
          <div class="flex items-center gap-2">
            <div class="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold shrink-0" :style="{ backgroundColor: getCustomerColor(selectedAppt.customerId) }">
              {{ selectedAppt.customerName.charAt(0) }}
            </div>
            <div>
              <p class="text-sm font-semibold text-gray-900">{{ selectedAppt.customerName }}</p>
              <p class="text-xs text-gray-500">{{ selectedAppt.serviceName }}</p>
            </div>
          </div>
          <div class="text-xs text-gray-600 space-y-1 pl-1">
            <p><span class="text-gray-400">Staff:</span> {{ selectedAppt.staffName }}</p>
            <p><span class="text-gray-400">Time:</span> {{ selectedAppt.startTime }} – {{ selectedAppt.endTime }}</p>
            <p><span class="text-gray-400">Duration:</span> {{ selectedAppt.serviceDuration }} min</p>
            <p><span class="text-gray-400">Price:</span> {{ formatCurrency(selectedAppt.price) }}</p>
          </div>
          <span class="inline-block text-xs px-2 py-0.5 rounded-full" :class="selectedAppt.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'">
            {{ selectedAppt.status }}
          </span>
        </div>
      </div>

      <!-- Appointment list -->
      <div class="flex-1 overflow-y-auto">
        <div
          v-for="appt in weekAppointments"
          :key="appt.id"
          class="px-4 py-3 border-b border-gray-50 hover:bg-gray-50 cursor-pointer transition-colors"
          :class="selectedAppt?.id === appt.id ? 'bg-primary-50' : ''"
          @click="selectedAppt = appt"
        >
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold shrink-0" :style="{ backgroundColor: getCustomerColor(appt.customerId) }">
              {{ appt.customerName.charAt(0) }}
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-xs font-medium text-gray-900 truncate">{{ appt.customerName }}</p>
              <p class="text-xs text-gray-500 truncate">{{ appt.serviceName }}</p>
            </div>
            <div class="text-right shrink-0">
              <p class="text-xs text-gray-500">{{ appt.date.slice(5) }}</p>
              <p class="text-xs font-medium text-gray-700">{{ appt.startTime }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- New Booking Modal -->
  <Teleport to="body">
    <div v-if="showBookingForm" class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div class="fixed inset-0 bg-black/40" @click="showBookingForm = false" />
      <div class="relative bg-white rounded-xl shadow-2xl w-full max-w-md p-6 z-10">
        <div class="flex items-center justify-between mb-5">
          <h3 class="text-lg font-semibold text-gray-900">New Booking</h3>
          <button @click="showBookingForm = false" class="text-gray-400 hover:text-gray-600 cursor-pointer">
            <UIcon name="i-lucide-x" />
          </button>
        </div>

        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1.5">Customer</label>
            <select v-model="newBooking.customerId" class="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500">
              <option value="">Select customer...</option>
              <option v-for="c in customers" :key="c.id" :value="c.id">{{ c.name }}</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1.5">Service</label>
            <select v-model="newBooking.serviceId" class="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500">
              <option value="">Select service...</option>
              <option v-for="s in services" :key="s.id" :value="s.id">{{ s.name }} ({{ s.duration }}min · {{ formatCurrency(s.price) }})</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1.5">Staff</label>
            <select v-model="newBooking.staffId" class="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500">
              <option value="">Select staff...</option>
              <option v-for="s in staff" :key="s.id" :value="s.id">{{ s.name }} · {{ s.role }}</option>
            </select>
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1.5">Date</label>
              <input v-model="newBooking.date" type="date" class="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1.5">Time</label>
              <input v-model="newBooking.time" type="time" class="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
            </div>
          </div>
        </div>

        <div class="flex gap-3 mt-6">
          <button @click="showBookingForm = false" class="flex-1 px-4 py-2.5 border border-gray-300 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
            Cancel
          </button>
          <button @click="createBooking" class="flex-1 px-4 py-2.5 bg-primary-600 text-white text-sm font-medium rounded-lg hover:opacity-90 cursor-pointer transition-opacity">
            Confirm Booking
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { mockAppointments, mockCustomers, mockStaff, mockServices } from '~/data/mock'
import type { Appointment } from '~/types'

definePageMeta({ layout: 'dashboard' })

const today = new Date('2026-06-11')
const weekOffset = ref(0)
const selectedAppt = ref<Appointment | null>(null)
const showBookingForm = ref(false)
const appointments = ref([...mockAppointments])
const customers = mockCustomers
const services = mockServices
const staff = mockStaff.filter(s => s.isActive)

const newBooking = ref({ customerId: '', serviceId: '', staffId: '', date: '2026-06-11', time: '09:00' })

const hours = Array.from({ length: 12 }, (_, i) => i + 8)

const weekDays = computed(() => {
  const startOfWeek = new Date(today)
  const day = startOfWeek.getDay()
  const diff = day === 0 ? -6 : 1 - day
  startOfWeek.setDate(startOfWeek.getDate() + diff + weekOffset.value * 7)

  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(startOfWeek)
    d.setDate(startOfWeek.getDate() + i)
    const dateStr = d.toISOString().split('T')[0]
    return {
      date: dateStr,
      dayName: d.toLocaleDateString('en', { weekday: 'short' }),
      dayNum: d.getDate(),
      isToday: dateStr === '2026-06-11'
    }
  })
})

const weekRangeLabel = computed(() => {
  const firstDate = weekDays.value[0]?.date ?? ''
  const lastDate = weekDays.value[6]?.date ?? ''
  if (!firstDate || !lastDate) return ''
  return `${new Date(firstDate).toLocaleDateString('en', { month: 'long', day: 'numeric' })} – ${new Date(lastDate).toLocaleDateString('en', { day: 'numeric', year: 'numeric' })}`
})

const weekAppointments = computed(() => {
  const dates = weekDays.value.map(d => d.date)
  return appointments.value.filter(a => dates.includes(a.date)).sort((a, b) => a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime))
})

const visibleAppointments = computed(() => weekAppointments.value)

function getApptStyle(appt: Appointment) {
  const dayIndex = weekDays.value.findIndex(d => d.date === appt.date)
  if (dayIndex === -1) return { display: 'none' }

  const timeParts = appt.startTime.split(':').map(Number)
  const startH = timeParts[0] ?? 8
  const startM = timeParts[1] ?? 0
  const topOffset = (startH - 8) * 64 + (startM / 60) * 64
  const height = (appt.serviceDuration / 60) * 64

  const colWidth = `calc((100% - 64px) / 7)`
  const colors = ['#a78bfa', '#34d399', '#f472b6', '#60a5fa', '#fb923c', '#22d3ee', '#e879f9']
  const color = colors[appt.staffId % colors.length]

  return {
    top: `${topOffset}px`,
    left: `calc(64px + ${dayIndex} * ${colWidth} + 2px)`,
    width: `calc(${colWidth} - 4px)`,
    height: `${Math.max(height, 24)}px`,
    backgroundColor: color + '22',
    borderLeft: `3px solid ${color}`,
    color: color
  }
}

function formatHour(h: number) {
  return `${h.toString().padStart(2, '0')}:00`
}

function formatCurrency(amount: number) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(amount)
}

function getCustomerColor(id: number) {
  return mockCustomers.find(c => c.id === id)?.avatarColor || '#a78bfa'
}

function prevWeek() { weekOffset.value-- }
function nextWeek() { weekOffset.value++ }
function goToToday() { weekOffset.value = 0 }

function createBooking() {
  if (!newBooking.value.customerId || !newBooking.value.serviceId || !newBooking.value.staffId) return

  const customer = customers.find(c => c.id === Number(newBooking.value.customerId))!
  const service = services.find(s => s.id === Number(newBooking.value.serviceId))!
  const staffMember = staff.find(s => s.id === Number(newBooking.value.staffId))!
  const timeParts2 = newBooking.value.time.split(':').map(Number)
  const h = timeParts2[0] ?? 9
  const m = timeParts2[1] ?? 0
  const endH = Math.floor((h * 60 + m + service.duration) / 60)
  const endM = (h * 60 + m + service.duration) % 60

  appointments.value.push({
    id: appointments.value.length + 1,
    customerId: customer.id,
    customerName: customer.name,
    staffId: staffMember.id,
    staffName: staffMember.name,
    serviceId: service.id,
    serviceName: service.name,
    serviceDuration: service.duration,
    date: newBooking.value.date,
    startTime: newBooking.value.time,
    endTime: `${endH.toString().padStart(2, '0')}:${endM.toString().padStart(2, '0')}`,
    status: 'pending',
    price: service.price,
    notes: ''
  })

  showBookingForm.value = false
  newBooking.value = { customerId: '', serviceId: '', staffId: '', date: '2026-06-11', time: '09:00' }
}
</script>
