<template>
  <div class="pl-[14px] pt-[14px] pr-[14px] pb-[24px] bg-[#fff] rounded-lg">
    <div class="flex items-center justify-between mb-4">
      <span class="text-[16px] text-[#000] font-bold">极致运营指标指控</span>
    </div>
    <OperationalMetrics :data="metricsData" />
    <div class="pl-[12px]">
      <RoundedButtonList v-model:value="tagTab" :incomeTagList="incomeTagList" />
    </div>
    <DevelopTable :opts="opts" />
    <DevelopTable :opts="opts" />
    <DevelopTable :opts="opts" />
  </div>
</template>

<script lang="ts" setup>
import { ref } from "vue";
import OperationalMetrics from "../components/OperationalMetrics.vue";
import type { MetricItem } from "../components/OperationalMetrics.vue";
import RoundedButtonList from "../components/RoundedButtonList.vue";
import DevelopTable from "./DevelopTable.vue";

const props = defineProps<{
  opts: any;
}>();

const metricsData = ref<MetricItem[]>([
  {
    id: 1,
    title: "极致成本",
    icon: "ri:computer-line",
    theme: "red",
    titleColor: "red",
    targetCount: 16,
    achievedCount: 2
  },
  {
    id: 3,
    title: "极致效率",
    icon: "ri:pie-chart-2-fill",
    theme: "blue",
    titleColor: "default",
    targetCount: 19,
    achievedCount: 2
  },
  {
    id: 4,
    title: "极致品质",
    icon: "ri:truck-fill",
    theme: "red",
    titleColor: "default",
    targetCount: 20,
    achievedCount: 2
  },
  {
    id: 5,
    title: "极致服务",
    icon: "ri:macbook-line",
    theme: "blue",
    titleColor: "default",
    targetCount: 12,
    achievedCount: 2
  },
  {
    id: 2,
    title: "AI进行",
    icon: "ri:bar-chart-horizontal-line",
    theme: "blue",
    titleColor: "default",
    targetCount: 12,
    achievedCount: 2
  }
]);

const tagTab = ref("全部");
const incomeTagList = ref([
  "全部",
  "研发效率",
  "产品效率",
  "线下营销效率",
  "线上营销效率",
  "零售市场效率",
  "供应效率",
  "运营效率"
]);
</script>

<!-- <style lang="scss" scoped></style> -->
