<script setup lang="ts">
import TouchpointMetric from "../components/TouchpointMetric.vue";
import PlatformList from "../components/PlatformList.vue";
import TrendChart from "../components/TrendChart.vue";

defineOptions({
  name: "TouchpointAnalysis"
});
</script>

<template>
  <div class="touchpoint-analysis bg-white p-5 rounded-lg">
    <div class="text-lg font-bold mb-6">好触点</div>

    <!-- Top Metrics -->
    <div class="flex gap-20 mb-10">
      <TouchpointMetric
        title="社媒触点错误数量"
        count="38"
        unit="个"
        closed-loop-count="30"
        :is-completed="false"
        target="10%"
        gap="-4.39亿"
      />
      <TouchpointMetric
        title="全网触点错误数量"
        count="303"
        unit="个"
        closed-loop-count="301"
        :is-completed="false"
        target="20%"
        gap="-4.39亿"
      />
    </div>

    <!-- Main Content Grid -->
    <div class="flex gap-10">
      <!-- Left: Platform List -->
      <div class="w-[300px] shrink-0">
        <PlatformList />
      </div>

      <!-- Right: Trend Chart -->
      <div class="flex-1">
        <TrendChart />
      </div>
    </div>
  </div>
</template>

<!-- <style scoped></style> -->
