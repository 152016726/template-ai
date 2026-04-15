<script setup lang="ts">
import { ref } from "vue";
import GoodProductMetric from "../components/GoodProductMetric.vue";
import BrandRankTable from "../components/BrandRankTable.vue";
import ProductCountTable from "../components/ProductCountTable.vue";
import GoodProductFilter, { type FilterForm } from "../components/GoodProductFilter.vue";

defineOptions({
  name: "GoodProduct"
});

// Mock filter values
const filters = ref<FilterForm>({
  category: "燃热",
  channel: "线上-全部",
  brand: "全部"
});

const handleFilterChange = (newFilters: FilterForm) => {
  console.log("Filters changed:", newFilters);
  filters.value = newFilters;
  // TODO: Refresh data based on new filters
};

// Mock Data for Metrics
const premiumMetric = {
  title: "品牌溢价能力",
  count: "-6.13%",
  countColor: "#D9001B",
  trend: "-0.52%",
  trendLabel: "同比",
  trendColor: "#D9001B",
  isCompleted: false,
  target: "-1.62%",
  gap: "-0.01%"
};

const newProductMetric = {
  title: "新产品占比",
  count: "20.5%",
  countColor: "#52C41A",
  trend: "6%",
  trendLabel: "同比",
  trendColor: "#52C41A",
  isCompleted: true, // "达成" (Green)
  target: "20%",
  gap: "0.5%"
};
</script>

<template>
  <div class="good-product bg-white p-5 rounded-lg">
    <div class="text-lg font-bold mb-6">好产品</div>

    <!-- Filters -->
    <div class="mb-8">
      <GoodProductFilter :initial-filters="filters" @change="handleFilterChange" />
    </div>

    <!-- Metrics -->
    <div class="flex gap-20 mb-10">
      <GoodProductMetric v-bind="premiumMetric" />
      <GoodProductMetric v-bind="newProductMetric" />
    </div>

    <!-- Tables -->
    <div class="flex gap-8">
      <div class="flex-1 min-w-0">
        <BrandRankTable />
      </div>
      <div class="flex-1 min-w-0">
        <ProductCountTable />
      </div>
    </div>
  </div>
</template>
