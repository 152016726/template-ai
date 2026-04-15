<template>
  <div class="patent-summary flex items-center bg-white px-5">
    <!-- Chart Section -->
    <div class="summary-chart w-[200px] relative">
      <VueEcharts
        ref="chartRef"
        v-model:options="chartOptions"
        :style="{ width: '200px', height: '200px' }"
      />
    </div>

    <!-- Equation Symbol -->
    <div class="text-[24px] font-bold text-[#999] mx-5">=</div>

    <!-- Stats Section -->
    <div class="stats-container flex items-start gap-8 flex-1">
      <div v-for="(item, index) in summaryData" :key="index" class="stat-item flex flex-col gap-1">
        <div class="flex items-center gap-2">
          <span class="w-3 h-3 rounded-[2px]" :style="{ backgroundColor: item.color }" />
          <span class="text-[14px] font-medium text-[#333]">{{ item.label }}</span>
        </div>
        <div class="flex items-baseline gap-2 mt-1">
          <span class="text-[24px] font-bold" :style="{ color: item.color }">
            {{ formatNumber(item.value) }}
          </span>
          <span class="text-[12px] text-[#06C913]">同比: {{ item.yoy }}</span>
        </div>
        <div class="flex items-center gap-2 text-[12px] text-[#999]">
          <span>竞对</span>
          <span class="flex items-center">
            <i
              class="bg-[#409EFF] w-3 h-3 rounded-full text-white flex items-center justify-center text-[10px] mr-1"
            >
              C
            </i>
            {{ formatNumber(item.competitor) }}
          </span>
          <span :class="getStatusClass(item.status)">{{ item.status }}</span>
        </div>
        <div class="text-[12px] text-[#999]">国家级占比 {{ item.nationalRate }}%</div>

        <!-- Plus symbol for all but last -->
        <div
          v-if="index < summaryData.length - 1"
          class="absolute right-[-25px] top-[20px] text-[20px] text-[#999] hidden"
        >
          +
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import VueEcharts from "@/components/VueEcharts";
import type { EChartsOption } from "echarts";

interface StatItem {
  label: string;
  value: number;
  yoy: number;
  competitor: number;
  status: "落后" | "超越";
  nationalRate: number;
  color: string;
}

const summaryData = ref<StatItem[]>([
  {
    label: "发明专利",
    value: 3324,
    yoy: 31,
    competitor: 4000,
    status: "落后",
    nationalRate: 5,
    color: "#409EFF"
  },
  {
    label: "实用专利",
    value: 2000,
    yoy: 31,
    competitor: 1000,
    status: "超越",
    nationalRate: 5,
    color: "#06C913"
  },
  {
    label: "外观专利",
    value: 1000,
    yoy: 31,
    competitor: 2000,
    status: "落后",
    nationalRate: 5,
    color: "#7585A2"
  },
  {
    label: "软件著作",
    value: 2000,
    yoy: 31,
    competitor: 4000,
    status: "落后",
    nationalRate: 5,
    color: "#F7C739"
  }
]);

// Add computed property to inject 'plus' signs visually if needed (using flex gap instead)

const formatNumber = (val: number) => new Intl.NumberFormat().format(val);

const getStatusClass = (status: string) => {
  return status === "落后" ? "text-[#D9001B]" : "text-[#06C913]";
};

const chartData = computed(() => {
  return summaryData.value.map(item => ({
    value: item.value,
    name: item.label,
    itemStyle: { color: item.color }
  }));
});

const labelOptions = {
  show: true,
  backgroundColor: "#fff",
  rich: {
    a: {
      color: "#333",
      fontSize: 14
    },
    b: {
      color: "#333",
      fontSize: 24,
      fontWeight: 700,
      padding: [8, 0]
    },
    c: {
      fontSize: 12,
      color: "#12B000"
    }
  }
};

const chartOptions = computed<EChartsOption>(() => ({
  tooltip: {
    trigger: "item"
  },
  series: [
    {
      name: "专利分布",
      type: "pie",
      radius: [80, 90],
      avoidLabelOverlap: false,
      emphasis: {
        label: {
          show: false
        }
      },
      label: Object.assign({}, labelOptions, {
        position: "center",
        formatter: function () {
          return ["{a|总专利数}", "{b|8,324}", "{c|同比：231}"].join("\n");
        }
      }),
      labelLine: {
        show: false
      },
      data: chartData.value
    }
  ]
}));
</script>

<style lang="scss" scoped>
.stats-container {
  position: relative;

  .stat-item {
    position: relative;

    &:not(:last-child)::after {
      position: absolute;
      top: 30%;
      right: -25px;
      font-size: 24px;
      font-weight: bold;
      color: #333;
      content: "+";
    }
  }
}
</style>
