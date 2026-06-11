<template>
  <div class="p-6 space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div>
        <h2 class="text-base font-semibold text-gray-900">Staff Members</h2>
        <p class="text-sm text-gray-500 mt-0.5">{{ activeCount }} active · {{ mockStaff.length }} total</p>
      </div>
      <button
        @click="openForm()"
        class="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:opacity-90 cursor-pointer transition-opacity"
      >
        <UIcon name="i-lucide-plus" class="text-sm" />
        Add Staff
      </button>
    </div>

    <!-- Staff Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div
        v-for="member in staffList"
        :key="member.id"
        class="bg-white rounded-xl border border-gray-200 p-5 hover:border-primary-200 transition-colors cursor-pointer"
        @click="openForm(member)"
      >
        <div class="flex items-start justify-between mb-4">
          <div class="flex items-center gap-3">
            <div class="w-11 h-11 rounded-full flex items-center justify-center text-white text-sm font-semibold shrink-0" :style="{ backgroundColor: member.avatarColor }">
              {{ member.name.charAt(0) }}
            </div>
            <div>
              <p class="text-sm font-semibold text-gray-900">{{ member.name }}</p>
              <p class="text-xs text-gray-500">{{ member.role }}</p>
            </div>
          </div>
          <span
            class="text-xs px-2 py-1 rounded-full"
            :class="member.isActive ? 'bg-green-50 text-green-600' : 'bg-gray-100 text-gray-500'"
          >
            {{ member.isActive ? 'Active' : 'Inactive' }}
          </span>
        </div>

        <div class="space-y-2 text-xs text-gray-600">
          <div class="flex items-center gap-2">
            <UIcon name="i-lucide-phone" class="text-gray-400 shrink-0" />
            {{ member.phone }}
          </div>
          <div class="flex items-center gap-2">
            <UIcon name="i-lucide-clock" class="text-gray-400 shrink-0" />
            {{ member.startTime }} – {{ member.endTime }}
          </div>
          <div class="flex items-center gap-2">
            <UIcon name="i-lucide-calendar-days" class="text-gray-400 shrink-0" />
            {{ member.workDays.join(', ') }}
          </div>
        </div>

        <!-- This week stats -->
        <div class="mt-4 pt-4 border-t border-gray-100 grid grid-cols-2 gap-3">
          <div>
            <p class="text-lg font-semibold text-gray-900">{{ getStaffAppointments(member.id) }}</p>
            <p class="text-xs text-gray-500">This week</p>
          </div>
          <div>
            <p class="text-lg font-semibold text-gray-900">{{ formatCurrency(getStaffRevenue(member.id)) }}</p>
            <p class="text-xs text-gray-500">Revenue</p>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Staff Form Modal -->
  <Teleport to="body">
    <div v-if="showForm" class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div class="fixed inset-0 bg-black/40" @click="showForm = false" />
      <div class="relative bg-white rounded-xl shadow-2xl w-full max-w-md p-6 z-10 max-h-[90vh] overflow-y-auto">
        <div class="flex items-center justify-between mb-5">
          <h3 class="text-lg font-semibold text-gray-900">{{ editingStaff ? 'Edit Staff' : 'Add Staff Member' }}</h3>
          <button @click="showForm = false" class="text-gray-400 hover:text-gray-600 cursor-pointer">
            <UIcon name="i-lucide-x" />
          </button>
        </div>

        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
            <input v-model="form.name" type="text" placeholder="Staff name" class="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1.5">Role</label>
            <input v-model="form.role" type="text" placeholder="e.g. Senior Stylist" class="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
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
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1.5">Start Time</label>
              <input v-model="form.startTime" type="time" class="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1.5">End Time</label>
              <input v-model="form.endTime" type="time" class="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
            </div>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1.5">Work Days</label>
            <div class="flex flex-wrap gap-2">
              <button
                v-for="day in allDays"
                :key="day"
                @click="toggleDay(day)"
                class="px-3 py-1.5 text-xs rounded-lg border transition-colors cursor-pointer"
                :class="form.workDays.includes(day) ? 'bg-primary-600 text-white border-primary-600' : 'border-gray-200 text-gray-600 hover:border-gray-300'"
              >
                {{ day }}
              </button>
            </div>
          </div>
          <div class="flex items-center gap-3">
            <input v-model="form.isActive" type="checkbox" id="active" class="w-4 h-4 text-primary-600 rounded cursor-pointer" />
            <label for="active" class="text-sm text-gray-700 cursor-pointer">Active staff member</label>
          </div>
        </div>

        <div class="flex gap-3 mt-6">
          <button @click="showForm = false" class="flex-1 px-4 py-2.5 border border-gray-300 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
            Cancel
          </button>
          <button @click="saveStaff" class="flex-1 px-4 py-2.5 bg-primary-600 text-white text-sm font-medium rounded-lg hover:opacity-90 cursor-pointer transition-opacity">
            {{ editingStaff ? 'Save Changes' : 'Add Staff' }}
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { mockStaff, mockAppointments, mockSales } from '~/data/mock'
import type { Staff } from '~/types'

definePageMeta({ layout: 'dashboard' })

const staffList = ref([...mockStaff])
const showForm = ref(false)
const editingStaff = ref<Staff | null>(null)
const allDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

const defaultForm = () => ({
  name: '', role: '', phone: '', email: '',
  avatarColor: '#a78bfa', isActive: true,
  workDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
  startTime: '09:00', endTime: '18:00'
})

const form = ref(defaultForm())

const activeCount = computed(() => staffList.value.filter(s => s.isActive).length)

function openForm(member?: Staff) {
  editingStaff.value = member || null
  form.value = member ? { ...member } : defaultForm()
  showForm.value = true
}

function toggleDay(day: string) {
  const idx = form.value.workDays.indexOf(day)
  if (idx === -1) form.value.workDays.push(day)
  else form.value.workDays.splice(idx, 1)
}

function saveStaff() {
  if (!form.value.name) return
  if (editingStaff.value) {
    const idx = staffList.value.findIndex(s => s.id === editingStaff.value!.id)
    if (idx !== -1) staffList.value[idx] = { ...editingStaff.value, ...form.value }
  } else {
    staffList.value.push({ id: staffList.value.length + 1, ...form.value })
  }
  showForm.value = false
}

function getStaffAppointments(staffId: number) {
  return mockAppointments.filter(a => a.staffId === staffId).length
}

function getStaffRevenue(staffId: number) {
  return mockSales.filter(s => s.staffName === mockStaff.find(st => st.id === staffId)?.name).reduce((sum, s) => sum + s.total, 0)
}

function formatCurrency(amount: number) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(amount)
}
</script>
