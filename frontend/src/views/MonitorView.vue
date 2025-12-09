<template>
  <div class="space-y-6">
    <!-- Header with Back Button -->
    <div class="flex items-center justify-between">
      <div>
        <h2 class="text-2xl font-bold text-white">System Monitor</h2>
        <p class="mt-1 text-sm text-slate-400">Real-time metrics for {{ monitorStore.status?.id || 'Database' }}</p>
      </div>
      <div class="flex items-center gap-3">
        <span class="px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          Live Monitoring
        </span>
      </div>
    </div>

    <!-- Loading State -->
    <div v-if="monitorStore.loading" class="text-center py-20">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
      <p class="mt-4 text-slate-400">Loading system status...</p>
    </div>

    <!-- Error State -->
    <div v-else-if="monitorStore.error" class="bg-rose-500/10 border border-rose-500/20 p-4 rounded-xl">
      <div class="flex">
        <div class="flex-shrink-0">
          <svg class="h-5 w-5 text-rose-400" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
          </svg>
        </div>
        <div class="ml-3">
          <h3 class="text-sm font-medium text-rose-400">Error loading data</h3>
          <div class="mt-2 text-sm text-rose-300/80">
            <p>{{ monitorStore.error }}</p>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="space-y-6">
      <!-- Status Cards -->
      <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatusCard
          title="System Status"
          :value="monitorStore.status?.status || 'Unknown'"
          :status="monitorStore.status?.status === 'online' ? 'success' : 'error'"
          :icon="ServerIcon"
        />
        <StatusCard
          title="Uptime"
          :value="monitorStore.status?.uptime || '-'"
          status="normal"
          :icon="ClockIcon"
        />
        <StatusCard
          title="Active Connections"
          :value="monitorStore.status?.activeConnections || 0"
          :status="monitorStore.status?.activeConnections > 80 ? 'warning' : 'normal'"
          :icon="UsersIcon"
        />
        <StatusCard
          title="Transactions/sec"
          :value="monitorStore.status?.tps || 0"
          status="success"
          :icon="ActivityIcon"
        />
      </div>

      <!-- Tabs -->
      <div class="border-b border-slate-700/50">
        <nav class="-mb-px flex space-x-8" aria-label="Tabs">
          <button
            v-for="tab in tabs"
            :key="tab.name"
            @click="currentTab = tab.name"
            class="whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors"
            :class="[
              currentTab === tab.name
                ? 'border-blue-500 text-blue-400'
                : 'border-transparent text-slate-400 hover:text-slate-200 hover:border-slate-600'
            ]"
          >
            {{ tab.label }}
          </button>
        </nav>
      </div>

      <!-- Tab Content -->
      <div class="min-h-[400px]">
        <KeepAlive>
          <component 
            :is="currentTabComponent" 
            :metrics="monitorStore.metrics"
            :dbInfo="monitorStore.dbInfo"
            :replicationStats="monitorStore.replicationStats"
            :sessions="monitorStore.sessions"
            @refresh="handleRefresh"
            @kill="handleKillSession"
          />
        </KeepAlive>
      </div>

      <!-- Recent Alerts (Only show on Overview) -->
      <div v-if="currentTab === 'overview'" class="bg-slate-800 border border-slate-700/50 shadow-lg rounded-xl overflow-hidden">
        <div class="px-6 py-5 border-b border-slate-700/50 flex justify-between items-center">
          <h3 class="text-lg leading-6 font-medium text-white">Recent Alerts</h3>
          <button class="text-sm text-blue-400 hover:text-blue-300 transition-colors">View All</button>
        </div>
        <ul class="divide-y divide-slate-700/50">
          <li v-for="alert in monitorStore.alerts" :key="alert.id" class="px-6 py-4 hover:bg-slate-700/30 transition-colors">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-3">
                <span
                  class="flex-shrink-0 w-2 h-2 rounded-full"
                  :class="{
                    'bg-rose-500': alert.type === 'error',
                    'bg-amber-500': alert.type === 'warning',
                    'bg-blue-500': alert.type === 'info'
                  }"
                ></span>
                <p class="text-sm font-medium text-slate-200">{{ alert.message }}</p>
              </div>
              <div class="text-xs text-slate-500">
                {{ alert.time }}
              </div>
            </div>
          </li>
          <li v-if="monitorStore.alerts.length === 0" class="px-6 py-8 text-sm text-slate-500 text-center">
            No active alerts
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue';
import { useMonitorStore } from '../stores/monitor';
import StatusCard from '../components/StatusCard.vue';
import MonitorOverview from '../components/monitor/MonitorOverview.vue';
import MonitorReplication from '../components/monitor/MonitorReplication.vue';
import MonitorSessions from '../components/monitor/MonitorSessions.vue';
import { ServerIcon, ClockIcon, UsersIcon, ActivityIcon } from 'lucide-vue-next';

const props = defineProps({
  id: {
    type: String,
    required: true,
  }
});

const monitorStore = useMonitorStore();
let pollInterval;

const tabs = [
  { name: 'overview', label: 'Overview' },
  { name: 'replication', label: 'Replication' },
  { name: 'sessions', label: 'Sessions' },
];

const currentTab = ref('overview');

const currentTabComponent = computed(() => {
  switch (currentTab.value) {
    case 'overview': return MonitorOverview;
    case 'replication': return MonitorReplication;
    case 'sessions': return MonitorSessions;
    default: return MonitorOverview;
  }
});

const loadData = () => {
  monitorStore.fetchAllData(props.id);
};

const handleRefresh = () => {
  if (currentTab.value === 'sessions') {
    monitorStore.refreshSessions(props.id);
  } else if (currentTab.value === 'replication') {
    monitorStore.refreshReplication(props.id);
  }
};

const handleKillSession = async (pid) => {
  try {
    await monitorStore.terminateSession(props.id, pid);
    // Show success notification (could use a toast library here)
    alert(`Session ${pid} terminated successfully.`);
  } catch (err) {
    alert(`Failed to terminate session: ${err.message}`);
  }
};

onMounted(() => {
  loadData();
  // Poll every 30 seconds
  pollInterval = setInterval(() => {
    monitorStore.fetchAllData(props.id, true);
  }, 30000);
});

watch(() => props.id, () => {
  loadData();
});

onUnmounted(() => {
  if (pollInterval) clearInterval(pollInterval);
});
</script>
