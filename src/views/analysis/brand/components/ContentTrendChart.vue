<script setup lang="ts">
import { ref, onMounted } from "vue";
import VueEcharts from "@/components/VueEcharts";
import * as echarts from "echarts";

const activeType = ref("voice");

const list = [
  { label: "全网声量", value: "voice" },
  { label: "全网互动量", value: "interact" },
  { label: "粉丝数", value: "fans" }
];

const echartsOptions = ref({});

const getMockData = () => {
  // Generate standard normal distribution-ish bar data
  return [100, 280, 230, 230, 230, 180, 280, 0, 0, 0, 0, 0];
};

const updateChart = () => {
  echartsOptions.value = {
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "shadow"
      }
    },
    grid: {
      left: "3%",
      right: "4%",
      bottom: "3%",
      containLabel: true
    },
    xAxis: [
      {
        type: "category",
        data: [
          "1月",
          "2月",
          "3月",
          "4月",
          "5月",
          "6月",
          "7月",
          "8月",
          "9月",
          "10月",
          "11月",
          "12月"
        ],
        axisTick: {
          alignWithLabel: true
        },
        axisLine: {
          lineStyle: {
            color: "#E5E6EB"
          }
        },
        axisLabel: {
          color: "#86909C"
        }
      }
    ],
    yAxis: [
      {
        type: "value",
        splitLine: {
          lineStyle: {
            type: "dashed",
            color: "#E5E6EB"
          }
        }
      }
    ],
    series: [
      {
        name: "Direct",
        type: "bar",
        barWidth: "20%",
        itemStyle: {
          color: "#247FE6", // Blue color from image
          borderRadius: [2, 2, 0, 0]
        },
        data: getMockData()
      }
    ]
  };
};

onMounted(() => {
  updateChart();
});
</script>

<template>
  <div class="content-trend-chart w-full h-full flex flex-col">
    <div class="flex justify-between items-center mb-4">
      <div class="font-bold text-sm">指标趋势</div>
    </div>
    <div class="mb-4">
      <el-radio-group v-model="activeType" size="small" @change="updateChart">
        <el-radio v-for="item in list" :key="item.value" :value="item.value" :label="item.value">
          {{ item.label }}
        </el-radio>
      </el-radio-group>
    </div>
    <div class="flex-1 min-h-[300px]">
      <VueEcharts :options="echartsOptions" />
    </div>
  </div>
</template>

<style scoped>
:deep(.el-radio__input.is-checked + .el-radio__label) {
  color: #d9001b;
}

:deep(.el-radio__input.is-checked .el-radio__inner) {
  background: #d9001b;
  border-color: #d9001b;
}
</style>
