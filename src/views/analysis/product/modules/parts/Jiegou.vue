<script setup lang="ts">
import { ref } from "vue";
import ButtonTab from "@/views/components/buttonTab.vue";
import CategoryScale from "../../components/jiegou/CategoryScale.vue";
import PriceSegment from "../../components/jiegou/PriceSegment.vue";
import TopModels from "../../components/jiegou/TopModels.vue";
import RegionalAnalysis from "../../components/jiegou/RegionalAnalysis.vue";

defineOptions({
  name: "Jiegou"
});

const filterTab = ref("品类规模");

const tabList = ref([
  {
    label: "品类规模",
    value: "品类规模"
  },
  {
    label: "价格段",
    value: "价格段"
  },
  {
    label: "TOP机型",
    value: "TOP机型"
  },
  {
    label: "区域分析",
    value: "区域分析"
  }
]);
</script>

<template>
  <div class="jiegou-module">
    <ButtonTab v-model:value="filterTab" class="mb-5" :source="tabList" />

    <CategoryScale v-if="filterTab === '品类规模'" />
    <PriceSegment v-if="filterTab === '价格段'" />
    <TopModels v-if="filterTab === 'TOP机型'" />
    <RegionalAnalysis v-if="filterTab === '区域分析'" />
  </div>
</template>
