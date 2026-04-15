<script setup lang="ts">
import GoodProductMetric from "../components/GoodProductMetric.vue";
import ServiceTrendChart from "../components/ServiceTrendChart.vue";

defineOptions({
  name: "GoodService"
});

const metrics = [
  {
    title: "客服满意度",
    count: "98%",
    countColor: "#52C41A", // Green
    trend: "-0.52%",
    trendLabel: "同比",
    trendColor: "#D9001B", // Red
    isCompleted: true,
    target: "97%",
    gap: "1%"
  },
  {
    title: "NPS",
    count: "9",
    countColor: "#52C41A", // Green
    trend: "-0.52",
    trendLabel: "同比",
    trendColor: "#D9001B", // Red
    isCompleted: true,
    target: "8",
    gap: "1"
  },
  {
    title: "电商差评率",
    count: "0.9%",
    countColor: "#52C41A", // Green (Low is good)
    trend: "-8.52%",
    trendLabel: "同比",
    trendColor: "#52C41A", // Green (Decreased is good)
    isCompleted: true,
    target: "0.8%",
    gap: "6%"
  },
  {
    title: "NSR",
    count: "9",
    countColor: "#52C41A", // Green
    trend: "-1.52",
    trendLabel: "同比",
    trendColor: "#D9001B", // Red
    isCompleted: true,
    target: "8",
    gap: "1"
  },
  {
    title: "小红书非负率",
    count: "10%",
    countColor: "#52C41A", // Green
    trend: "2.52%",
    trendLabel: "同比",
    trendColor: "#52C41A", // Green
    isCompleted: true,
    target: "4%",
    gap: "6%"
  },
  {
    title: "触点错误率",
    count: "70",
    countColor: "#D9001B", // Red (High is bad)
    trend: "-15",
    trendLabel: "同比",
    trendColor: "#D9001B", // Red (Assuming) - Wait, in image it is red -15.
    isCompleted: false, // Red Badge
    target: "80", // Target 80, Actual 70? If error rate, lower is better?
    // Image: Values: 70 Red. Target: 80. Gap: -10. Status: Not Reached (Red).
    // Usually error rate target is max limit. If 70 < 80, it should be good?
    // Maybe Higher is better for "Touchpoint Accuracy"? Title is "触点错误率".
    // If rate is 70 and target 80, and it is failing... maybe it is "Accuracy"?
    // Let's stick to visual: Red 70, Red Status.
    gap: "-10"
  }
];
</script>

<template>
  <div class="good-service bg-white p-5 rounded-lg">
    <div class="text-lg font-bold mb-6">好服务</div>

    <div class="flex gap-10">
      <!-- Left: Metrics Grid -->
      <div class="flex-1 max-w-[50%] grid grid-cols-2 gap-y-8 gap-x-12">
        <div v-for="(item, idx) in metrics" :key="idx">
          <GoodProductMetric v-bind="item" />
        </div>
      </div>

      <!-- Right: Chart -->
      <div class="flex-1 min-w-[400px]">
        <ServiceTrendChart />
      </div>
    </div>
  </div>
</template>
