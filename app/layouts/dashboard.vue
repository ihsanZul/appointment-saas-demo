<template>
  <div class="flex h-screen bg-gray-50 overflow-hidden">
    <!-- Sidebar -->
    <aside class="w-64 bg-white border-r border-gray-200 flex flex-col shrink-0">
      <!-- Logo -->
      <div class="px-6 py-5 border-b border-gray-100">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
            <UIcon name="i-lucide-calendar-heart" class="text-white text-sm" />
          </div>
          <div>
            <p class="text-sm font-semibold text-gray-900">AppointEase</p>
            <p class="text-xs text-gray-500">Salon & Spa Demo</p>
          </div>
        </div>
      </div>

      <!-- Navigation -->
      <nav class="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
        <NuxtLink
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer"
          :class="isActive(item.path)
            ? 'bg-primary-50 text-primary-600'
            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'"
        >
          <UIcon :name="item.icon" class="text-base shrink-0" />
          {{ item.label }}
        </NuxtLink>
      </nav>

      <!-- Bottom -->
      <div class="px-4 py-4 border-t border-gray-100">
        <div class="flex items-center gap-3 px-3 py-2">
          <div class="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center shrink-0">
            <UIcon name="i-lucide-user" class="text-primary-600 text-sm" />
          </div>
          <div class="min-w-0">
            <p class="text-xs font-medium text-gray-900 truncate">Demo Salon</p>
            <p class="text-xs text-gray-500 truncate">admin@demosalon.com</p>
          </div>
        </div>
      </div>
    </aside>

    <!-- Main content -->
    <main class="flex-1 overflow-hidden flex flex-col">
      <!-- Topbar -->
      <header class="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between shrink-0">
        <div>
          <h1 class="text-lg font-semibold text-gray-900">{{ currentPageTitle }}</h1>
          <p class="text-xs text-gray-500">Thursday, June 11, 2026</p>
        </div>
        <div class="flex items-center gap-3">
          <UBadge color="success" variant="subtle" size="sm">
            <UIcon name="i-lucide-circle" class="text-[8px] mr-1" /> Live
          </UBadge>
          <div class="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center cursor-pointer">
            <UIcon name="i-lucide-bell" class="text-primary-600 text-sm" />
          </div>
        </div>
      </header>

      <!-- Page content -->
      <div
        class="flex-1 overflow-y-auto"
        :class="$route.path === '/dashboard/calendar' ? 'overflow-hidden' : 'overflow-y-auto'"
      >
        <slot />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: 'i-lucide-layout-dashboard' },
  { path: '/dashboard/calendar', label: 'Calendar', icon: 'i-lucide-calendar' },
  { path: '/dashboard/sales', label: 'Sales', icon: 'i-lucide-receipt' },
  { path: '/dashboard/staff', label: 'Staff', icon: 'i-lucide-users' },
  { path: '/dashboard/customers', label: 'Customers', icon: 'i-lucide-user-circle' }
]

const pageTitles: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/dashboard/calendar': 'Booking Calendar',
  '/dashboard/sales': 'Sales & Payments',
  '/dashboard/staff': 'Staff Management',
  '/dashboard/customers': 'Customer CRM'
}

const currentPageTitle = computed(() => pageTitles[route.path] || 'Dashboard')

const isActive = (path: string) => {
  if (path === '/dashboard') return route.path === '/dashboard'
  return route.path.startsWith(path)
}
</script>
