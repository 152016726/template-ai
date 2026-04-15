<script setup lang="ts">
import { ref } from "vue";

interface RankItem {
  id: number;
  rank: number;
  rankChange: number; // positive = green, negative = red, 0 = gray
  brandName: string;
  retailSales: string;
  retailSalesTrend: string;
  retailSalesTrendUp: boolean;
  marketShare: string;
  marketShareTrend: string;
  marketShareTrendUp: boolean;
  avgPrice: string;
  avgPriceTrend: string;
  avgPriceTrendUp: boolean;
  retailVol: number;
  retailVolChange: number;
}

const listData = ref<RankItem[]>([
  {
    id: 1,
    rank: 1,
    rankChange: 1,
    brandName: "卡萨帝",
    retailSales: "27,102",
    retailSalesTrend: "+16.7%",
    retailSalesTrendUp: true,
    marketShare: "13.2%",
    marketShareTrend: "+2.2%",
    marketShareTrendUp: true,
    avgPrice: "5113",
    avgPriceTrend: "-2.9%",
    avgPriceTrendUp: false,
    retailVol: 6,
    retailVolChange: 0
  },
  {
    id: 2,
    rank: 2,
    rankChange: -1,
    brandName: "A.O.史密斯",
    retailSales: "26,645",
    retailSalesTrend: "-10.3%",
    retailSalesTrendUp: false,
    marketShare: "13.0%",
    marketShareTrend: "-2.8%",
    marketShareTrendUp: false,
    avgPrice: "5764",
    avgPriceTrend: "+0.7%",
    avgPriceTrendUp: true,
    retailVol: 3,
    retailVolChange: -2
  },
  {
    id: 3,
    rank: 3,
    rankChange: 0,
    brandName: "万和",
    retailSales: "23,017",
    retailSalesTrend: "+2.0%",
    retailSalesTrendUp: true,
    marketShare: "11.2%",
    marketShareTrend: "+0.3%",
    marketShareTrendUp: true,
    avgPrice: "5764",
    avgPriceTrend: "+0.7%",
    avgPriceTrendUp: true,
    retailVol: 3,
    retailVolChange: -2
  },
  {
    id: 4,
    rank: 4,
    rankChange: 3,
    brandName: "万家乐",
    retailSales: "20,599",
    retailSalesTrend: "+3.7%",
    retailSalesTrendUp: true,
    marketShare: "10.2%",
    marketShareTrend: "-4.0%",
    marketShareTrendUp: false,
    avgPrice: "5764",
    avgPriceTrend: "+0.7%",
    avgPriceTrendUp: true,
    retailVol: 3,
    retailVolChange: -2
  },
  {
    id: 5,
    rank: 5,
    rankChange: 1,
    brandName: "海尔",
    retailSales: "18,478",
    retailSalesTrend: "-0.6%",
    retailSalesTrendUp: false,
    marketShare: "9.0%",
    marketShareTrend: "0%",
    marketShareTrendUp: false,
    avgPrice: "5764",
    avgPriceTrend: "+0.7%",
    avgPriceTrendUp: true,
    retailVol: 3,
    retailVolChange: -2
  },
  {
    id: 6,
    rank: 6,
    rankChange: -1,
    brandName: "华帝",
    retailSales: "10,478",
    retailSalesTrend: "-0.6%",
    retailSalesTrendUp: false,
    marketShare: "9.0%",
    marketShareTrend: "0%",
    marketShareTrendUp: false,
    avgPrice: "5764",
    avgPriceTrend: "+0.7%",
    avgPriceTrendUp: true,
    retailVol: 3,
    retailVolChange: 2
  },
  {
    id: 7,
    rank: 7,
    rankChange: 3,
    brandName: "万家乐",
    retailSales: "20,599",
    retailSalesTrend: "+3.7%",
    retailSalesTrendUp: true,
    marketShare: "10.2%",
    marketShareTrend: "-4.0%",
    marketShareTrendUp: false,
    avgPrice: "5764",
    avgPriceTrend: "+0.7%",
    avgPriceTrendUp: true,
    retailVol: 3,
    retailVolChange: -2
  },
  {
    id: 8,
    rank: 8,
    rankChange: -1,
    brandName: "海尔",
    retailSales: "18,478",
    retailSalesTrend: "-0.6%",
    retailSalesTrendUp: false,
    marketShare: "9.0%",
    marketShareTrend: "0%",
    marketShareTrendUp: false,
    avgPrice: "5764",
    avgPriceTrend: "+0.7%",
    avgPriceTrendUp: true,
    retailVol: 3,
    retailVolChange: 2
  },
  {
    id: 9,
    rank: 9,
    rankChange: 1,
    brandName: "华帝",
    retailSales: "18,478",
    retailSalesTrend: "-0.6%",
    retailSalesTrendUp: false,
    marketShare: "9.0%",
    marketShareTrend: "0%",
    marketShareTrendUp: false,
    avgPrice: "5764",
    avgPriceTrend: "+0.7%",
    avgPriceTrendUp: true,
    retailVol: 3,
    retailVolChange: -2
  }
]);

const getTrendClass = (val: number | boolean, isBool = false) => {
  if (isBool) {
    return val ? "text-[#52C41A]" : "text-[#D9001B]";
  }
  const num = val as number;
  if (num > 0) return "text-[#52C41A]";
  if (num < 0) return "text-[#D9001B]";
  return "text-[#999]";
};

const getTrendPrefix = (val: number) => (val > 0 ? "+" : "");
</script>

<template>
  <div class="brand-rank-table">
    <div class="font-bold text-[#333] mb-4">TOP50品牌榜</div>
    <vxe-table :data="listData" border="none" :show-header="true" align="left">
      <!-- Rank -->
      <vxe-column title="排名" width="80">
        <template #default="{ row }">
          <div class="flex items-center gap-2">
            <span class="text-[#333] font-medium">{{ row.rank }}</span>
            <span :class="getTrendClass(row.rankChange)" class="text-xs">
              {{ getTrendPrefix(row.rankChange) }}{{ row.rankChange }}
            </span>
          </div>
        </template>
      </vxe-column>

      <!-- Brand -->
      <vxe-column title="品牌" field="brandName" min-width="100" />

      <!-- Retail Sales -->
      <vxe-column title="零售额 (万)" min-width="120" align="right">
        <template #default="{ row }">
          <div class="flex flex-col items-end">
            <span
              class="text-[#333] font-medium"
              :class="getTrendClass(row.retailSalesTrendUp, true)"
            >
              {{ row.retailSales }}
            </span>
            <span class="text-[#999] text-xs">{{ row.retailSalesTrend }}</span>
          </div>
        </template>
      </vxe-column>

      <!-- Market Share -->
      <vxe-column title="市场占有率" min-width="120" align="right">
        <template #default="{ row }">
          <div class="flex flex-col items-end">
            <span
              class="text-[#333] font-medium"
              :class="getTrendClass(row.marketShareTrendUp, true)"
            >
              {{ row.marketShare }}
            </span>
            <span class="text-[#999] text-xs">{{ row.marketShareTrend }}</span>
          </div>
        </template>
      </vxe-column>

      <!-- Avg Price -->
      <vxe-column title="均价" min-width="100" align="right">
        <template #default="{ row }">
          <div class="flex flex-col items-end">
            <span class="text-[#333] font-medium" :class="getTrendClass(row.avgPriceTrendUp, true)">
              {{ row.avgPrice }}
            </span>
            <span class="text-[#999] text-xs">{{ row.avgPriceTrend }}</span>
          </div>
        </template>
      </vxe-column>

      <!-- Retail Vol -->
      <vxe-column title="零售量" min-width="80" align="right">
        <template #default="{ row }">
          <div class="flex flex-col items-end">
            <span
              class="text-[#333] font-medium"
              :class="getTrendClass(row.retailVolChange > 0, true)"
            >
              {{ row.retailVol }}
            </span>
            <span class="text-xs" :class="getTrendClass(row.retailVolChange)">
              {{ getTrendPrefix(row.retailVolChange) }}{{ row.retailVolChange }}
            </span>
          </div>
        </template>
      </vxe-column>
    </vxe-table>
  </div>
</template>

<style lang="scss" scoped>
/* Replicate the transparent style from ContentPlatformTable if needed, but image shows standard table headers usually */
:deep(.vxe-header--column) {
  font-size: 12px;
  font-weight: bold;
  color: #333;
  background-color: #f7f8fa !important;
  border-bottom: none !important;
}

:deep(.vxe-body--column) {
  padding: 12px 0;
  vertical-align: middle !important;
  border-bottom: 1px solid #f0f0f0 !important;
}

:deep(.vxe-table--border-line) {
  display: none;
}
</style>
