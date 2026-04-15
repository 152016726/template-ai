<script setup lang="ts">
import GoodProductMetric from "../components/GoodProductMetric.vue";
import OperationPlatformTable from "../components/OperationPlatformTable.vue";
import OperationTrendChart from "../components/OperationTrendChart.vue";

defineOptions({
  name: "GoodOperation"
});

const metrics = [
  {
    title: "品牌曝光率",
    count: "20%",
    countColor: "#D9001B",
    trend: "8.52%",
    trendLabel: "同比",
    trendColor: "#D9001B", // All Red in image
    isCompleted: false, // Badge "未达成"
    target: "40.4%",
    gap: "-20.4%"
  },
  {
    title: "品牌调研触达率",
    count: "20%",
    countColor: "#D9001B",
    trend: "8.52%",
    trendLabel: "同比",
    trendColor: "#D9001B",
    isCompleted: false,
    target: "40.4%",
    gap: "-20.4%"
  },
  {
    title: "会员俱乐部会员人数",
    count: "456.3万",
    countColor: "#D9001B",
    trend: "-8.52%",
    trendLabel: "同比",
    trendColor: "#D9001B",
    isCompleted: false,
    target: "550万",
    gap: "-93.7万"
  },
  {
    title: "会员俱乐部活跃人数",
    count: "130万",
    countColor: "#D9001B",
    trend: "-8.52%",
    trendLabel: "同比",
    trendColor: "#D9001B",
    isCompleted: false,
    target: "140万",
    gap: "-10万"
  }
];
</script>

<template>
  <div class="good-operation bg-white p-5 rounded-lg">
    <div class="text-lg font-bold mb-6">好运营</div>

    <!-- Top Metrics -->
    <div class="flex gap-20 mb-8 overflow-x-auto pb-4">
      <div v-for="(item, idx) in metrics" :key="idx" class="min-w-[200px]">
        <GoodProductMetric v-bind="item" />
      </div>
    </div>

    <!-- Bottom Section -->
    <div class="flex gap-10">
      <!-- Left: Platform Table -->
      <div class="flex-[3]">
        <OperationPlatformTable />
      </div>

      <!-- Right: Trend Chart -->
      <div class="flex-[2] min-w-[300px]">
        <OperationTrendChart />
      </div>
    </div>
  </div>
</template>
