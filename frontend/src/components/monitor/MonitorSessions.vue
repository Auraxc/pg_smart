<template>
  <div class="space-y-4">
    <!-- Toolbar -->
    <div class="flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-800 border border-slate-700/50 p-4 rounded-xl shadow-sm">
      <div class="flex items-center gap-2">
        <button 
          v-for="filter in filters" 
          :key="filter.value"
          @click="currentFilter = filter.value"
          class="px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
          :class="currentFilter === filter.value ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700'"
        >
          {{ filter.label }}
        </button>
      </div>
      
      <div class="flex items-center gap-3 w-full sm:w-auto">
        <div class="relative flex-1 sm:flex-none">
          <input 
            v-model="searchQuery"
            type="text" 
            placeholder="Search query or user..." 
            class="w-full sm:w-64 bg-slate-900 border border-slate-700 text-slate-200 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block pl-10 p-2"
          >
          <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg class="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          </div>
        </div>
        <button @click="$emit('refresh')" class="p-2 text-slate-400 hover:text-white bg-slate-700/50 hover:bg-slate-700 rounded-lg transition-colors">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
        </button>
      </div>
    </div>

    <!-- Table -->
    <div class="bg-slate-800 border border-slate-700/50 shadow-lg rounded-xl overflow-hidden">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-slate-700/50">
          <thead class="bg-slate-900/50">
            <tr>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">PID</th>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">User</th>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">State</th>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Duration</th>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider w-1/3">Query</th>
              <th scope="col" class="px-6 py-3 text-right text-xs font-medium text-slate-400 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-700/50 bg-slate-800">
            <tr v-for="session in filteredSessions" :key="session.pid" class="hover:bg-slate-700/30 transition-colors group">
              <td class="px-6 py-4 whitespace-nowrap text-sm font-mono text-slate-400">{{ session.pid }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-white">{{ session.user }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm">
                <span 
                  class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full"
                  :class="{
                    'bg-emerald-500/10 text-emerald-400': session.state === 'active',
                    'bg-amber-500/10 text-amber-400': session.state === 'idle in transaction',
                    'bg-slate-500/10 text-slate-400': session.state === 'idle'
                  }"
                >
                  {{ session.state }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-slate-300">{{ session.duration }}</td>
              <td class="px-6 py-4 text-sm text-slate-300 font-mono truncate max-w-xs" :title="session.query">
                {{ session.query || '-' }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <button 
                  @click="confirmKill(session)"
                  class="text-rose-400 hover:text-rose-300 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  Kill
                </button>
              </td>
            </tr>
            <tr v-if="filteredSessions.length === 0">
              <td colspan="6" class="px-6 py-8 text-center text-sm text-slate-500">
                No sessions found matching filters.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const props = defineProps({
  sessions: {
    type: Array,
    default: () => [],
  },
});

const emit = defineEmits(['refresh', 'kill']);

const currentFilter = ref('all');
const searchQuery = ref('');

const filters = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Idle', value: 'idle' },
  { label: 'Idle in Tx', value: 'idle in transaction' },
];

const filteredSessions = computed(() => {
  return props.sessions.filter(session => {
    // State Filter
    if (currentFilter.value !== 'all' && session.state !== currentFilter.value) {
      return false;
    }
    // Search Filter
    if (searchQuery.value) {
      const query = searchQuery.value.toLowerCase();
      return (
        session.user.toLowerCase().includes(query) ||
        (session.query && session.query.toLowerCase().includes(query))
      );
    }
    return true;
  });
});

const confirmKill = (session) => {
  if (confirm(`Are you sure you want to terminate session ${session.pid}?`)) {
    emit('kill', session.pid);
  }
};
</script>
