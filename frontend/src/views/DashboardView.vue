<template>
  <div class="space-y-8">
    <div class="flex justify-between items-center">
      <div>
        <h2 class="text-2xl font-bold text-white">Dashboard</h2>
        <p class="mt-1 text-sm text-slate-400">Overview of all connected database clusters</p>
      </div>
      <button class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
        <PlusIcon class="w-4 h-4" />
        Add Database
      </button>
    </div>

    <!-- Loading State -->
    <div v-if="monitorStore.loading && !monitorStore.databases.length" class="text-center py-20">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
      <p class="mt-4 text-slate-400">Loading databases...</p>
    </div>

    <!-- Database Grid -->
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div 
        v-for="db in monitorStore.databases" 
        :key="db.id"
        @click="router.push({ name: 'monitor', params: { id: db.id } })"
        class="group bg-slate-800 border border-slate-700 rounded-xl p-6 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10 transition-all cursor-pointer relative overflow-hidden"
      >
        <!-- Status Indicator -->
        <div class="absolute top-0 right-0 p-4">
          <div class="flex items-center gap-2">
            <span 
              class="w-2.5 h-2.5 rounded-full animate-pulse"
              :class="db.status === 'online' ? 'bg-emerald-500' : 'bg-amber-500'"
            ></span>
            <span 
              class="text-xs font-medium uppercase tracking-wider"
              :class="db.status === 'online' ? 'text-emerald-400' : 'text-amber-400'"
            >
              {{ db.status }}
            </span>
          </div>
        </div>

        <div class="flex items-start gap-4 mb-6">
          <div class="p-3 bg-slate-700/50 rounded-lg group-hover:bg-blue-500/20 group-hover:text-blue-400 transition-colors">
            <DatabaseIcon class="w-6 h-6 text-slate-400 group-hover:text-blue-400" />
          </div>
          <div>
            <h3 class="text-lg font-semibold text-white group-hover:text-blue-400 transition-colors">{{ db.name }}</h3>
            <p class="text-sm text-slate-400">{{ db.host }}:{{ db.port }}</p>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div class="bg-slate-900/50 rounded-lg p-3">
            <div class="text-xs text-slate-500 mb-1">CPU Usage</div>
            <div class="text-lg font-medium text-white">{{ db.cpu }}%</div>
            <div class="w-full bg-slate-700 h-1.5 rounded-full mt-2 overflow-hidden">
              <div 
                class="h-full rounded-full transition-all duration-500"
                :class="db.cpu > 80 ? 'bg-rose-500' : 'bg-blue-500'"
                :style="{ width: `${db.cpu}%` }"
              ></div>
            </div>
          </div>
          <div class="bg-slate-900/50 rounded-lg p-3">
            <div class="text-xs text-slate-500 mb-1">Memory</div>
            <div class="text-lg font-medium text-white">{{ db.memory }}%</div>
            <div class="w-full bg-slate-700 h-1.5 rounded-full mt-2 overflow-hidden">
              <div 
                class="h-full rounded-full transition-all duration-500"
                :class="db.memory > 80 ? 'bg-rose-500' : 'bg-purple-500'"
                :style="{ width: `${db.memory}%` }"
              ></div>
            </div>
          </div>
        </div>
        
        <div class="mt-4 pt-4 border-t border-slate-700/50 flex justify-between items-center text-xs text-slate-500">
          <span>v{{ db.version }}</span>
          <span class="group-hover:translate-x-1 transition-transform flex items-center gap-1">
            View Details <ArrowRightIcon class="w-3 h-3" />
          </span>
        </div>
      </div>

      <!-- Add New Placeholder -->
      <div class="bg-slate-800/50 border border-dashed border-slate-700 rounded-xl p-6 flex flex-col items-center justify-center gap-4 hover:border-slate-500 hover:bg-slate-800 transition-all cursor-pointer group min-h-[240px]">
        <div class="p-4 bg-slate-800 rounded-full group-hover:scale-110 transition-transform">
          <PlusIcon class="w-8 h-8 text-slate-500 group-hover:text-white" />
        </div>
        <span class="text-slate-500 font-medium group-hover:text-white">Connect New Database</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useMonitorStore } from '../stores/monitor';
import { DatabaseIcon, PlusIcon, ArrowRightIcon } from 'lucide-vue-next';

const router = useRouter();
const monitorStore = useMonitorStore();

onMounted(() => {
  monitorStore.fetchDatabases();
});
</script>
