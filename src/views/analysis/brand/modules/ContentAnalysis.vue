<script setup lang="ts">
import ContentMetric from "../components/ContentMetric.vue";
import ContentPlatformTable from "../components/ContentPlatformTable.vue";
import ContentTrendChart from "../components/ContentTrendChart.vue";

defineOptions({
  name: "ContentAnalysis"
});
</script>

<template>
  <div class="content-analysis bg-white p-5 rounded-lg">
    <div class="text-lg font-bold mb-6">好内容</div>

    <!-- Top Metrics -->
    <div class="flex gap-20 mb-8">
      <ContentMetric
        title="全网声量"
        count="2,390.82万"
        trend="68.52%"
        :is-completed="false"
        target="4.64亿"
        gap="-4.39亿"
      />
      <ContentMetric
        title="全网互动量"
        count="1,290.82万"
        trend="68.52%"
        :is-completed="false"
        target="4.64亿"
        gap="-4.39亿"
      />
      <ContentMetric
        title="微信指数"
        count="1,345万"
        trend="-12.52%"
        :is-completed="true"
        target="1,223万"
        gap="0.3%"
      />
    </div>

    <!-- Main Content Grid -->
    <div class="flex gap-10">
      <!-- Left: Platform Table -->
      <div class="flex-[3]">
        <ContentPlatformTable />
      </div>

      <!-- Right: Trend Chart -->
      <div class="flex-[1] min-w-[300px]">
        <ContentTrendChart />
      </div>
    </div>
  </div>
</template>

<!-- <style scoped></style> -->
