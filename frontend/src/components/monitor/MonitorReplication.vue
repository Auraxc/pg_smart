<template>
  <div class="bg-slate-800 border border-slate-700/50 shadow-lg rounded-xl overflow-hidden">
    <div class="px-6 py-5 border-b border-slate-700/50 flex justify-between items-center">
      <h3 class="text-lg leading-6 font-medium text-white">Replication Slots</h3>
      <button @click="$emit('refresh')" class="text-sm text-blue-400 hover:text-blue-300 transition-colors">
        Refresh
      </button>
    </div>

    <div class="overflow-x-auto">
      <table class="min-w-full divide-y divide-slate-700/50">
        <thead class="bg-slate-900/50">
          <tr>
            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Slot Name</th>
            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Status</th>
            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">State</th>
            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Client Addr</th>
            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Current LSN</th>
            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Lag</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-700/50 bg-slate-800">
          <tr v-for="slot in replicationStats" :key="slot.name" class="hover:bg-slate-700/30 transition-colors">
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">{{ slot.name }}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm">
              <span 
                class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full"
                :class="slot.active ? 'bg-emerald-500/10 text-emerald-400' : 'bg-slate-500/10 text-slate-400'"
              >
                {{ slot.active ? 'Active' : 'Inactive' }}
              </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-slate-300">{{ slot.state }}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-slate-300">{{ slot.client_addr || '-' }}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-slate-400 font-mono">{{ slot.lsn }}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm">
              <span class="font-medium" :class="getLagClass(slot.lag)">{{ slot.lag }}</span>
            </td>
          </tr>
          <tr v-if="!replicationStats || replicationStats.length === 0">
            <td colspan="6" class="px-6 py-8 text-center text-sm text-slate-500">
              No replication slots found.
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Replication Lag Chart -->
    <div class="p-6 border-t border-slate-700/50">
      <MetricChart
        title="Replication Lag (Bytes)"
        :series="metrics?.replication_lag"
      />
    </div>
  </div>
</template>

<script setup>
import MetricChart from '../MetricChart.vue';

const props = defineProps({
  replicationStats: Array,
  metrics: Object,
});

const getLagClass = (lag) => {
  if (!lag) return 'text-slate-400';
  if (lag.includes('GB') || (lag.includes('MB') && parseInt(lag) > 100)) return 'text-rose-400';
  if (lag.includes('MB')) return 'text-amber-400';
  return 'text-emerald-400';
};
</script>
