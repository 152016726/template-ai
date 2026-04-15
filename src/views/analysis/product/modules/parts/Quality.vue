<script setup lang="ts">
import { ref, watch } from "vue";
import ButtonTab from "@/views/components/buttonTab.vue";
import CostOverviewCard from "@/components/CostOverviewCard.vue";
import type { SummaryInfo } from "@/components/CostOverviewCard.vue";
import QualityMetricTable from "../../components/QualityMetricTable.vue";
import type { QualityRow } from "../../components/QualityMetricTable.vue";
import { eOptions, eTableObj, eCardObj } from "./static";

defineOptions({ name: "Quality" });

type Prop = {
  opts?: {
    tab: string;
    month: string;
    dateRange: string[];
  };
};

defineProps<Prop>();

// ── Tabs ──────────────────────────────────────────────
const activeTab = ref("product");
const tabs = ref([
  { label: "产品质量", value: "product" },
  { label: "供应质量", value: "supply" },
  { label: "服务质量", value: "service" }
]);

watch(activeTab, val => {
  summaryList.value = eCardObj[val];
  metricOptions.value = eOptions[val];
  tableData.value = eTableObj[val];
});

// ── Overview Cards ────────────────────────────────────
const summaryList = ref([
  {
    id: 1,
    targetLabel: "产品平台数",
    targetValue: "1.31%",
    statusLabel: "达成",
    yoy: "-0.06%",
    subTarget: "目标: 1.37%",
    achievedLabel: "缺口: -0.06%"
  },
  {
    id: 2,
    targetLabel: "新品生命周期故障率",
    targetValue: "0.87%",
    statusLabel: "达成",
    yoy: "-0.06%",
    subTarget: "目标: 0.98%",
    achievedLabel: "缺口: -0.06%"
  },
  {
    id: 3,
    targetLabel: "质量成本损失额",
    targetValue: "4617.52万",
    statusLabel: "达成",
    yoy: "-0.06%",
    subTarget: "目标: 6074.1万",
    achievedLabel: "缺口: 1457万"
  }
]);

// ── Metric Radio Filter ───────────────────────────────
const activeMetric = ref("生命周期故障率");
const metricOptions = ref(eOptions.product);

// ── Table Columns ─────────────────────────────────────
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

// ── Table Data ────────────────────────────────────────
const tableData = ref<QualityRow[]>(eTableObj.product);
</script>

<template>
  <div class="pt-4 pb-2">
    <!-- Tabs -->
    <ButtonTab v-model:value="activeTab" :source="tabs" class="mb-[30px]" />

    <!-- Overview Cards -->
    <div class="flex flex-wrap gap-[60px]">
      <CostOverviewCard
        v-for="summary in summaryList"
        :key="summary.id"
        :data="summary"
        class="achieved"
      />
    </div>

    <!-- Metric Radio Filter -->
    <div class="flex items-center gap-[20px] mb-[16px]">
      <span class="text-[12px] text-[#86909C]">品类</span>
      <el-radio-group v-model="activeMetric" size="small">
        <el-radio
          v-for="option in metricOptions"
          :key="option.value"
          :label="option.value"
          class="text-[12px]"
        >
          {{ option.label }}
        </el-radio>
      </el-radio-group>
    </div>

    <!-- Table -->
    <QualityMetricTable :columns="monthColumns" :data="tableData" />
  </div>
</template>

<style lang="scss" scoped>
// Override overview card status color for "达成" (green)
:deep(.achieved) {
  /* stylelint-disable-next-line */
  .text-\[\#F53F3F\] {
    color: #00b42a !important;
  }

  /* stylelint-disable-next-line */
  .bg-\[\#F53F3F\] {
    background-color: #00b42a !important;
  }
}
</style>
