<script setup lang="ts">
import { ref, watch } from "vue";
import ButtonTab from "@/views/components/buttonTab.vue";
import CostOverviewCard from "@/components/CostOverviewCard.vue";
import CostRankTable from "../../components/CostRankTable.vue";
import CostProgressTable from "../../components/CostProgressTable.vue";
import CostEnergyTable from "../../components/CostEnergyTable.vue";

defineOptions({
  name: "Cost"
});

// Configure Tabs
const activeTab = ref("cost");
const tabs = ref([
  { label: "成本战略", value: "cost" },
  { label: "关键战役", value: "keyBattle" },
  { label: "体系/能力", value: "system" }
]);

watch(activeTab, val => {
  if (val === "cost") {
    summaryList.value = list;
  } else if (val === "system") {
    summaryList.value = arr;
  }
});

const list = [
  {
    id: 1,
    targetLabel: "目标降本金额",
    targetValue: "4000.05万",
    statusLabel: "未达成",
    subTarget: "目标: 1亿",
    achievedLabel: "达成率: 40%"
  }
];

const arr = [
  {
    id: 1,
    targetLabel: "产品平台数",
    targetValue: "4000.05万",
    statusLabel: "未达成",
    subTarget: "目标: 1亿",
    achievedLabel: "达成率: 40%"
  },
  {
    id: 2,
    targetLabel: "CBB部件数",
    targetValue: "4000.05万",
    statusLabel: "未达成",
    subTarget: "目标: 1亿",
    achievedLabel: "达成率: 40%"
  },
  {
    id: 3,
    targetLabel: "平台化/通用化达成率",
    targetValue: "4000.05万",
    statusLabel: "未达成",
    subTarget: "目标: 1亿",
    achievedLabel: "达成率: 40%"
  }
];

// Summary Options (Array to be v-for'd as requested)
const summaryList = ref(list);

// Configure Rank list data
const rankData = ref([
  { id: 1, name: "热水产品线降本项目组", cost: "48.95万", percent: "30%" },
  { id: 2, name: "厨电产品线降本项目组", cost: "48.49万", percent: "28%" },
  { id: 3, name: "洗净产品线降本项目组", cost: "38.54万", percent: "28%" },
  { id: 4, name: "跨品类物料降本项目组", cost: "38.54万", percent: "28%" },
  { id: 5, name: "物流与库存降本项目组", cost: "38.54万", percent: "28%" }
]);

// Configure Table Columns
const monthColumns = ref([
  { prop: "m11", label: "11月" },
  { prop: "m10", label: "10月" },
  { prop: "m9", label: "9月" },
  { prop: "m8", label: "8月" },
  { prop: "m7", label: "7月" },
  { prop: "m6", label: "6月" },
  { prop: "m5", label: "5月" },
  { prop: "m4", label: "4月" }
]);

// Configure Table Data
const progressData = ref([
  {
    id: 1,
    name: "热水产品线降本项目组",
    m11: { current: "300W", target: "200W", status: "success" }
  },
  { id: 2, name: "厨电产品线降本项目组" },
  { id: 3, name: "洗净产品线降本项目组" },
  { id: 4, name: "跨品类物料降本项目组" },
  { id: 5, name: "物流与库存降本项目组" },
  { id: 6, name: "服务降本项目组" },
  { id: 7, name: "极致运营管理项目组" }
]);

const activeMetric = ref("产品平台数");
const metricOptions = ref([
  { label: "产品平台数", value: "产品平台数" },
  { label: "CBB部件数", value: "CBB部件数" },
  { label: "平台化/通用化达成率", value: "平台化/通用化达成率" }
]);
</script>

<template>
  <div class="pt-4 pb-2">
    <!-- Tabs -->
    <ButtonTab v-model:value="activeTab" :source="tabs" class="mb-[30px]" />

    <!-- Overview Array -->
    <div class="flex flex-wrap gap-[60px]">
      <CostOverviewCard v-for="summary in summaryList" :key="summary.id" :data="summary" />
    </div>

    <!-- Metric Radio Filter -->
    <el-radio-group v-model="activeMetric" class="mb-[10px]" size="small">
      <el-radio
        v-for="option in metricOptions"
        :key="option.value"
        :label="option.value"
        class="text-[12px]"
      >
        {{ option.label }}
      </el-radio>
    </el-radio-group>

    <!-- Rank and Progress Table in Same Horizontal Layout -->
    <div v-if="activeTab === 'cost'" class="flex gap-[60px]">
      <!-- Left Panel: Ranking -->
      <div class="w-[350px] shrink-0">
        <CostRankTable :data="rankData" />
      </div>

      <!-- Right Panel: Progress Table -->
      <CostProgressTable :columns="monthColumns" :data="progressData" />
    </div>
    <div v-else>
      <CostEnergyTable :columns="monthColumns" :data="progressData" />
    </div>
  </div>
</template>

<!-- <style lang="scss" scoped></style> -->
