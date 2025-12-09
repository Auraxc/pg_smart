<template>
  <div class="bg-slate-800 border border-slate-700/50 shadow-lg rounded-xl overflow-hidden hover:border-slate-600 transition-all duration-300 group">
    <div class="p-5">
      <div class="flex items-center justify-between">
        <div class="flex-1 min-w-0">
          <p class="text-sm font-medium text-slate-400 truncate group-hover:text-slate-300 transition-colors">
            {{ title }}
          </p>
          <div class="mt-1 flex items-baseline">
            <p class="text-2xl font-semibold text-white">
              {{ value }}
            </p>
          </div>
        </div>
        <div class="flex-shrink-0 ml-4 p-2 bg-slate-700/50 rounded-lg group-hover:bg-slate-700 transition-colors">
          <component 
            :is="icon" 
            class="h-6 w-6" 
            :class="iconColorClass"
            aria-hidden="true" 
          />
        </div>
      </div>
    </div>
    <div class="bg-slate-900/30 px-5 py-3 border-t border-slate-700/50">
      <div class="text-xs font-medium flex items-center gap-2">
        <span class="w-2 h-2 rounded-full" :class="statusDotClass"></span>
        <span :class="statusColorClass">
          {{ statusText }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  title: String,
  value: [String, Number],
  status: {
    type: String,
    default: 'normal', // normal, warning, error
  },
  icon: [Object, Function], // Component or SVG
});

const iconColorClass = computed(() => {
  switch (props.status) {
    case 'warning': return 'text-amber-400';
    case 'error': return 'text-rose-400';
    case 'success': return 'text-emerald-400';
    default: return 'text-blue-400';
  }
});

const statusDotClass = computed(() => {
  switch (props.status) {
    case 'warning': return 'bg-amber-500';
    case 'error': return 'bg-rose-500';
    case 'success': return 'bg-emerald-500';
    default: return 'bg-slate-500';
  }
});

const statusColorClass = computed(() => {
  switch (props.status) {
    case 'warning': return 'text-amber-400';
    case 'error': return 'text-rose-400';
    case 'success': return 'text-emerald-400';
    default: return 'text-slate-400';
  }
});

const statusText = computed(() => {
  switch (props.status) {
    case 'warning': return 'Warning';
    case 'error': return 'Critical';
    case 'success': return 'Healthy';
    default: return 'Normal';
  }
});
</script>
