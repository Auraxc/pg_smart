<template>
  <div class="bg-slate-800 border border-slate-700/50 shadow-lg rounded-xl p-5 hover:border-slate-600 transition-all duration-300">
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-sm font-medium text-slate-300">{{ title }}</h3>
      <div class="flex items-center gap-2">
        <span class="w-2 h-2 rounded-full" :style="{ backgroundColor: color }"></span>
      </div>
    </div>
    <div ref="chartRef" class="w-full h-64"></div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch, onUnmounted, nextTick } from 'vue';
import * as echarts from 'echarts';

const props = defineProps({
  title: String,
  data: Array, // Legacy: Array of { time, value }
  series: Array, // New: Array of { name, data: [{time, value}], color }
  color: {
    type: String,
    default: '#3b82f6',
  },
});

const chartRef = ref(null);
let chartInstance = null;

const initChart = () => {
  if (!chartRef.value) return;
  
  // Check if DOM has dimensions
  if (chartRef.value.clientWidth === 0 || chartRef.value.clientHeight === 0) {
    // Retry later if dimensions are 0
    setTimeout(initChart, 100);
    return;
  }
  
  chartInstance = echarts.init(chartRef.value, 'dark'); // Use dark theme
  updateChart();
  
  window.addEventListener('resize', handleResize);
};

const updateChart = () => {
  if (!chartInstance) return;
  if (!props.data && !props.series) return;

  const getSeriesData = () => {
    if (props.series) {
      return props.series.map((s, index) => ({
        name: s.name,
        type: 'line',
        smooth: true,
        showSymbol: false,
        lineStyle: {
          color: s.color || props.color,
          width: 3,
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: s.color || props.color },
            { offset: 1, color: 'rgba(0,0,0,0)' },
          ]),
          opacity: 0.1,
        },
        data: s.data.map(item => item.value),
      }));
    } else {
      return [{
        name: props.title,
        type: 'line',
        smooth: true,
        showSymbol: false,
        lineStyle: {
          color: props.color,
          width: 3,
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: props.color },
            { offset: 1, color: 'rgba(0,0,0,0)' },
          ]),
          opacity: 0.3,
        },
        data: props.data.map(item => item.value),
      }];
    }
  };

  // Extract time labels from the first series or data
  const timeLabels = props.series 
    ? props.series[0]?.data.map(item => item.time) 
    : props.data?.map(item => item.time);

  const option = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(15, 23, 42, 0.9)',
      borderColor: '#334155',
      textStyle: {
        color: '#f1f5f9',
      },
    },
    legend: {
      show: !!props.series,
      textStyle: {
        color: '#94a3b8'
      },
      bottom: 0
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: props.series ? '10%' : '3%',
      top: '10%',
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: timeLabels,
      axisLine: {
        lineStyle: {
          color: '#475569',
        },
      },
      axisLabel: {
        color: '#94a3b8',
      },
      splitLine: {
        show: false,
      },
    },
    yAxis: {
      type: 'value',
      axisLine: {
        show: false,
      },
      axisLabel: {
        color: '#94a3b8',
      },
      splitLine: {
        lineStyle: {
          color: '#334155',
          type: 'dashed',
        },
      },
    },
    series: getSeriesData(),
  };

  chartInstance.setOption(option, true); // true = not merge, replace
};

const handleResize = () => {
  chartInstance?.resize();
};

onMounted(() => {
  nextTick(() => {
    initChart();
  });
});

watch(() => [props.data, props.series], () => {
  updateChart();
}, { deep: true });

onUnmounted(() => {
  window.removeEventListener('resize', handleResize);
  chartInstance?.dispose();
});
</script>
