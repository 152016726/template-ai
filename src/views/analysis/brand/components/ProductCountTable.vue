<script setup lang="ts">
import { ref } from "vue";

interface ProductCountItem {
  id: number;
  rank: number;
  rankChange: number;
  brandName: string;
  top10: number | null;
  top10Change: number;
  top20: number | null;
  top20Change: number;
  top30: number | null;
  top30Change: number;
  top50: number | null;
  top50Change: number;
}

const listData = ref<ProductCountItem[]>([
  {
    id: 1,
    rank: 1,
    rankChange: 1,
    brandName: "卡萨帝",
    top10: null,
    top10Change: 0,
    top20: null,
    top20Change: 0,
    top30: null,
    top30Change: 0,
    top50: 6,
    top50Change: 0
  },
  {
    id: 2,
    rank: 2,
    rankChange: -1,
    brandName: "A.O.史密斯",
    top10: null,
    top10Change: 0,
    top20: null,
    top20Change: 0,
    top30: null,
    top30Change: 0,
    top50: 3,
    top50Change: -2
  },
  {
    id: 3,
    rank: 3,
    rankChange: 0,
    brandName: "万和",
    top10: null,
    top10Change: 0,
    top20: null,
    top20Change: 0,
    top30: null,
    top30Change: 0,
    top50: 3,
    top50Change: -2
  },
  {
    id: 4,
    rank: 4,
    rankChange: 3,
    brandName: "万家乐",
    top10: null,
    top10Change: 0,
    top20: null,
    top20Change: 0,
    top30: null,
    top30Change: 0,
    top50: 3,
    top50Change: -2
  },
  {
    id: 5,
    rank: 5,
    rankChange: 1,
    brandName: "海尔",
    top10: null,
    top10Change: 0,
    top20: null,
    top20Change: 0,
    top30: null,
    top30Change: 0,
    top50: 3,
    top50Change: -2
  },
  {
    id: 6,
    rank: 6,
    rankChange: -1,
    brandName: "华帝",
    top10: null,
    top10Change: 0,
    top20: null,
    top20Change: 0,
    top30: null,
    top30Change: 0,
    top50: 3,
    top50Change: 2
  },
  {
    id: 7,
    rank: 7,
    rankChange: 3,
    brandName: "万家乐",
    top10: null,
    top10Change: 0,
    top20: null,
    top20Change: 0,
    top30: null,
    top30Change: 0,
    top50: 3,
    top50Change: -2
  },
  {
    id: 8,
    rank: 8,
    rankChange: -1,
    brandName: "海尔",
    top10: null,
    top10Change: 0,
    top20: null,
    top20Change: 0,
    top30: null,
    top30Change: 0,
    top50: 3,
    top50Change: 2
  },
  {
    id: 9,
    rank: 9,
    rankChange: 1,
    brandName: "华帝",
    top10: null,
    top10Change: 0,
    top20: null,
    top20Change: 0,
    top30: null,
    top30Change: 0,
    top50: 3,
    top50Change: -2
  }
]);

const getTrendClass = (val: number) => {
  if (val > 0) return "text-[#52C41A]";
  if (val < 0) return "text-[#D9001B]";
  return "text-[#999]"; // Change 0 as gray?
};
const getValueClass = (val: number) => {
  // Large numbers seemed green in image regardless? Or colored by trend?
  // In left table sales was Green with +16.7%.
  // In right table, 6 is Green with +0.
  // 3 is Green with -2.
  // So distinct logic. Let's make it green if present for now as per image dominance.
  return "text-[#52C41A]";
};
const getTrendPrefix = (val: number) => (val > 0 ? "+" : "");
</script>

<template>
  <div class="product-count-table">
    <div class="font-bold text-[#333] mb-4">TOP产品数量</div>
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

      <!-- TOP10 -->
      <vxe-column title="TOP10产品数" min-width="100" align="right">
        <template #default="{ row }">
          <div v-if="row.top10 !== null" class="flex flex-col items-end">
            <span class="font-medium" :class="getValueClass(row.top10)">
              {{ row.top10 }}
            </span>
            <span class="text-xs" :class="getTrendClass(row.top10Change)">
              {{ getTrendPrefix(row.top10Change) }}{{ row.top10Change }}
            </span>
          </div>
        </template>
      </vxe-column>

      <!-- TOP20 -->
      <vxe-column title="TOP20产品数" min-width="100" align="right">
        <template #default="{ row }">
          <div v-if="row.top20 !== null" class="flex flex-col items-end">
            <span class="font-medium" :class="getValueClass(row.top20)">
              {{ row.top20 }}
            </span>
            <span class="text-xs" :class="getTrendClass(row.top20Change)">
              {{ getTrendPrefix(row.top20Change) }}{{ row.top20Change }}
            </span>
          </div>
        </template>
      </vxe-column>

      <!-- TOP30 -->
      <vxe-column title="TOP30产品数" min-width="100" align="right">
        <template #default="{ row }">
          <div v-if="row.top30 !== null" class="flex flex-col items-end">
            <span class="font-medium" :class="getValueClass(row.top30)">
              {{ row.top30 }}
            </span>
            <span class="text-xs" :class="getTrendClass(row.top30Change)">
              {{ getTrendPrefix(row.top30Change) }}{{ row.top30Change }}
            </span>
          </div>
        </template>
      </vxe-column>

      <!-- TOP50 -->
      <vxe-column title="TOP50产品数" min-width="100" align="right">
        <template #default="{ row }">
          <div v-if="row.top50 !== null" class="flex flex-col items-end">
            <span class="font-medium" :class="getValueClass(row.top50)">
              {{ row.top50 }}
            </span>
            <span class="text-xs" :class="getTrendClass(row.top50Change)">
              {{ getTrendPrefix(row.top50Change) }}{{ row.top50Change }}
            </span>
          </div>
        </template>
      </vxe-column>
    </vxe-table>
  </div>
</template>

<style scoped>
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
