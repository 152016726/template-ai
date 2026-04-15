<script setup lang="ts">
import { ref, onMounted } from "vue";
import VueEcharts from "@/components/VueEcharts";

const activeType = ref("member_count");

const list = [
  { label: "会员俱乐部会员人数", value: "member_count" },
  { label: "会员俱乐部活跃人数", value: "active_count" }
];

const echartsOptions = ref({});

const getMockData = () => {
  // Matching the bar heights roughly from the image:
  return [290, 240, 240, 240, 240, 180, 280, 0, 0, 0, 0, 0];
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
        max: 300,
        interval: 50,
        splitLine: {
          lineStyle: {
            type: "dashed",
            color: "#E5E6EB"
          }
        },
        axisLabel: {
          color: "#86909C"
        }
      }
    ],
    series: [
      {
        name: "Value",
        type: "bar",
        barWidth: "16px",
        itemStyle: {
          color: "#247FE6",
          borderRadius: 0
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
  <div class="operation-trend-chart w-full h-full flex flex-col">
    <div class="font-bold text-sm mb-6">指标走势</div>

    <div class="mb-6">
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
  color: #333;
}

:deep(.el-radio__input.is-checked .el-radio__inner) {
  background: #d9001b;
  border-color: #d9001b;
}

:deep(.el-radio__label) {
  font-weight: normal;
  color: #666;
}
</style>
