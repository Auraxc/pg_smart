<template>
  <div class="space-y-6">
    <!-- Charts Grid -->
    <div class="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <MetricChart
        title="CPU Usage (%)"
        :data="metrics?.cpu"
        color="#ef4444"
      />
      <MetricChart
        title="Memory Usage (MB)"
        :data="metrics?.memory"
        color="#3b82f6"
      />
      <MetricChart
        title="IOPS"
        :data="metrics?.iops"
        color="#10b981"
      />
      <MetricChart
        title="Connections"
        :data="metrics?.connections"
        color="#f59e0b"
      />
    </div>

    <!-- Info Card -->
    <div v-if="dbInfo" class="bg-slate-800 border border-slate-700/50 shadow-lg rounded-xl overflow-hidden">
      <div class="px-6 py-5 border-b border-slate-700/50">
        <h3 class="text-lg leading-6 font-medium text-white">System Information</h3>
      </div>
      <div class="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <!-- System Specs -->
        <div>
          <h4 class="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Hardware</h4>
          <dl class="space-y-3">
            <div class="flex justify-between">
              <dt class="text-slate-500">CPU Model</dt>
              <dd class="text-slate-200 text-right truncate ml-4" :title="dbInfo.system.model">{{ dbInfo.system.model }}</dd>
            </div>
            <div class="flex justify-between">
              <dt class="text-slate-500">Cores</dt>
              <dd class="text-slate-200">{{ dbInfo.system.cpuCores }}</dd>
            </div>
            <div class="flex justify-between">
              <dt class="text-slate-500">Total Memory</dt>
              <dd class="text-slate-200">{{ dbInfo.system.totalMemory }}</dd>
            </div>
            <div class="flex justify-between">
              <dt class="text-slate-500">OS</dt>
              <dd class="text-slate-200">{{ dbInfo.system.os }}</dd>
            </div>
          </dl>
        </div>

        <!-- DB Config -->
        <div>
          <h4 class="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">PostgreSQL Config</h4>
          <dl class="space-y-3">
            <div class="flex justify-between">
              <dt class="text-slate-500">Version</dt>
              <dd class="text-slate-200">{{ dbInfo.version }}</dd>
            </div>
            <div class="flex justify-between">
              <dt class="text-slate-500">Max Connections</dt>
              <dd class="text-slate-200">{{ dbInfo.config.max_connections }}</dd>
            </div>
            <div class="flex justify-between">
              <dt class="text-slate-500">Shared Buffers</dt>
              <dd class="text-slate-200">{{ dbInfo.config.shared_buffers }}</dd>
            </div>
            <div class="flex justify-between">
              <dt class="text-slate-500">Work Mem</dt>
              <dd class="text-slate-200">{{ dbInfo.config.work_mem }}</dd>
            </div>
          </dl>
        </div>

        <!-- Huge Pages (Conditional) -->
        <div v-if="showHugePages">
          <h4 class="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Huge Pages</h4>
          <dl class="space-y-3">
            <div class="flex justify-between">
              <dt class="text-slate-500">Status</dt>
              <dd class="text-emerald-400 font-medium">Enabled</dd>
            </div>
            <div class="flex justify-between">
              <dt class="text-slate-500">Page Size</dt>
              <dd class="text-slate-200">{{ dbInfo.hugePages.size }}</dd>
            </div>
            <div class="flex justify-between">
              <dt class="text-slate-500">Total Pages</dt>
              <dd class="text-slate-200">{{ dbInfo.hugePages.total }}</dd>
            </div>
            <div class="flex justify-between">
              <dt class="text-slate-500">Free Pages</dt>
              <dd class="text-slate-200">{{ dbInfo.hugePages.free }}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import MetricChart from '../MetricChart.vue';

const props = defineProps({
  metrics: Object,
  dbInfo: Object,
});

const showHugePages = computed(() => {
  if (!props.dbInfo?.hugePages) return false;
  // Show if enabled is true OR total memory > 64GB (mock logic)
  return props.dbInfo.hugePages.enabled;
});
</script>
