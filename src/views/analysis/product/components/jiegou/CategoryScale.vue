<script setup lang="ts">
import { ref } from "vue";
import FilterForm from "../filterForm.vue";
import StatCard from "../StatCard.vue";
import BrandTable from "../brandTable.vue";
import TrendChart from "../trendChart.vue";

defineOptions({ name: "CategoryScale" });

// 统计数据
const statisticsData = ref([
  {
    label: "线下总零售额",
    value: 20.51,
    unit: "亿",
    compareValue: 0.001, // 0.1%
    valueColor: "#06C913"
  },
  {
    label: "线下总零售量",
    value: 60.57,
    unit: "万",
    compareValue: 0.005, // 0.5%
    valueColor: "#06C913"
  },
  {
    label: "线下均价",
    value: 3391,
    unit: "",
    compareValue: -0.004, // -0.4%
    valueColor: "#D9001B"
  }
]);

// 品牌排名数据
const brandRankingData = ref([
  {
    rank: 1,
    rankChange: 2,
    brand: "卡萨帝",
    retailAmount: 27102,
    retailPercent: "3.6%",
    marketShare: "13.2%",
    shareChange: "-0.2%",
    avgPrice: 5113,
    priceChange: "3.7%",
    retailVolume: 6,
    volumeChange: "-2%"
  },
  {
    rank: 2,
    rankChange: -1,
    brand: "A O史密斯",
    retailAmount: 26645,
    retailPercent: "3.6%",
    marketShare: "13.0%",
    shareChange: "-0.2%",
    avgPrice: 5764,
    priceChange: "+6.7%",
    retailVolume: 5,
    volumeChange: "-2%"
  },
  {
    rank: 3,
    rankChange: 0,
    brand: "万和",
    retailAmount: 23057,
    retailPercent: "3.0%",
    marketShare: "11.2%",
    shareChange: "0.3%",
    avgPrice: 5764,
    priceChange: "+6.7%",
    retailVolume: 3,
    volumeChange: "-2%"
  },
  {
    rank: 4,
    rankChange: 3,
    brand: "万家乐",
    retailAmount: 20999,
    retailPercent: "2.7%",
    marketShare: "10.2%",
    shareChange: "-0.3%",
    avgPrice: 5764,
    priceChange: "+6.7%",
    retailVolume: 3,
    volumeChange: "-2%"
  },
  {
    rank: 5,
    rankChange: -1,
    brand: "海尔",
    retailAmount: 18478,
    retailPercent: "2.4%",
    marketShare: "9.0%",
    shareChange: "0%",
    avgPrice: 5764,
    priceChange: "+6.7%",
    retailVolume: 3,
    volumeChange: "-2%"
  },
  {
    rank: 6,
    rankChange: -1,
    brand: "华帝",
    retailAmount: 18478,
    retailPercent: "2.4%",
    marketShare: "9.0%",
    shareChange: "0%",
    avgPrice: 5764,
    priceChange: "+6.7%",
    retailVolume: 3,
    volumeChange: "-2%"
  }
]);

// 市场趋势数据
const trendData = ref([
  { month: "1月", retailAmount: 300, yearOnYear: 240 },
  { month: "2月", retailAmount: 240, yearOnYear: 140 },
  { month: "3月", retailAmount: 245, yearOnYear: 140 },
  { month: "4月", retailAmount: 240, yearOnYear: 140 },
  { month: "5月", retailAmount: 240, yearOnYear: 140 },
  { month: "6月", retailAmount: 180, yearOnYear: 140 },
  { month: "7月", retailAmount: 290, yearOnYear: 140 },
  { month: "8月", retailAmount: 0, yearOnYear: 0 },
  { month: "9月", retailAmount: 0, yearOnYear: 0 },
  { month: "10月", retailAmount: 0, yearOnYear: 0 },
  { month: "11月", retailAmount: 0, yearOnYear: 0 },
  { month: "12月", retailAmount: 0, yearOnYear: 0 }
]);
</script>

<template>
  <div class="category-scale">
    <FilterForm class="mb-2" />
    <StatCard :data-list="statisticsData" class="mb-5" />
    <div class="flex gap-5">
      <BrandTable :data-list="brandRankingData" :max-height="650" />
      <div class="flex-1 flex flex-col gap-4">
        <TrendChart :data-list="trendData" />
        <TrendChart :data-list="trendData" />
      </div>
    </div>
  </div>
</template>
