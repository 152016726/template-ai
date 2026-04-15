<script setup lang="ts">
import { div } from "@/utils/caculate";
import { ref } from "vue";

defineOptions({
  name: "CycleTable"
});

const tableData = ref([
  {
    id: 1,
    priceRange: "500-",
    topLabel: "TOP 4 (16%)",
    dev: { sku: 230, skuTrend: 18, special: "途瑞上市SKU 2" },
    intro: {
      sku: 230,
      skuTrend: 18,
      sales: 1390.82,
      salesTrend: 22.4,
      vol: 410.31,
      volTrend: 22.4,
      price: 420,
      priceTrend: -22
    },
    growth: {
      sku: 230,
      skuTrend: 18,
      sales: 1390.82,
      salesTrend: 22.4,
      vol: 410.31,
      volTrend: 22.4,
      price: 420,
      priceTrend: -22
    },
    mature: {
      sku: 230,
      skuTrend: 18,
      sales: 1390.82,
      salesTrend: 22.4,
      vol: 410.31,
      volTrend: 22.4,
      price: 420,
      priceTrend: -22,
      stock: 42,
      stockTrend: -2
    },
    decline: {
      sku: 230,
      skuTrend: 18,
      sales: 1390.82,
      salesTrend: 22.4,
      vol: 410.31,
      volTrend: 22.4,
      price: 420,
      priceTrend: -22,
      dead: 4,
      deadTrend: -22
    }
  },
  {
    id: 2,
    priceRange: "500-1000",
    topLabel: "TOP 3 (16%)",
    dev: { sku: 230, skuTrend: 18, special: "途瑞上市SKU 2" },
    intro: {
      sku: 230,
      skuTrend: 18,
      sales: 1390.82,
      salesTrend: 22.4,
      vol: 410.31,
      volTrend: 22.4,
      price: 420,
      priceTrend: -22
    },
    growth: {
      sku: 230,
      skuTrend: 18,
      sales: 1390.82,
      salesTrend: 22.4,
      vol: 410.31,
      volTrend: 22.4,
      price: 420,
      priceTrend: -22
    },
    mature: {
      sku: 230,
      skuTrend: 18,
      sales: 1390.82,
      salesTrend: 22.4,
      vol: 410.31,
      volTrend: 22.4,
      price: 420,
      priceTrend: -22
    },
    decline: {
      sku: 230,
      skuTrend: 18,
      sales: 1390.82,
      salesTrend: 22.4,
      vol: 410.31,
      volTrend: 22.4,
      price: 420,
      priceTrend: -22
    }
  },
  {
    id: 3,
    priceRange: "1000-1500",
    topLabel: "TOP 4 (16%)",
    dev: { sku: 230, skuTrend: 18, special: "途瑞上市SKU 2" },
    intro: {
      sku: 230,
      skuTrend: 18,
      sales: 1390.82,
      salesTrend: 22.4,
      vol: 410.31,
      volTrend: 22.4,
      price: 420,
      priceTrend: -22
    },
    growth: {
      sku: 230,
      skuTrend: 18,
      sales: 1390.82,
      salesTrend: 22.4,
      vol: 410.31,
      volTrend: 22.4,
      price: 420,
      priceTrend: -22
    },
    mature: {
      sku: 230,
      skuTrend: 18,
      sales: 1390.82,
      salesTrend: 22.4,
      vol: 410.31,
      volTrend: 22.4,
      price: 420,
      priceTrend: -22
    },
    decline: {
      sku: 230,
      skuTrend: 18,
      sales: 1390.82,
      salesTrend: 22.4,
      vol: 410.31,
      volTrend: 22.4,
      price: 420,
      priceTrend: -22
    }
  },
  {
    id: 4,
    priceRange: "1500-2000",
    topLabel: "TOP 3 (16%)",
    dev: {},
    intro: {},
    growth: {},
    mature: {},
    decline: {}
  }
]);

const formatTrend = (val: number) => {
  if (!val) return "";
  return val > 0 ? `+${val}` : `${val}`;
};

const getTrendColor = (val: number) => {
  return val > 0 ? "text-[#00B42A]" : "text-[#F53F3F]";
};
</script>

<template>
  <div class="cycle-table">
    <vxe-table
      :data="tableData"
      border="none"
      :show-header="true"
      :row-config="{ isHover: true }"
      align="left"
    >
      <!-- Price Grade Column -->
      <vxe-column title="价格级" width="120" fixed="left">
        <template #default="{ row }">
          <div>
            <div class="font-medium text-[#1F2329] text-sm mb-2">{{ row.priceRange }}</div>
            <div
              v-if="row.topLabel"
              class="bg-[#F2F3F5] text-[#646A73] text-xs px-2 py-0.5 inline-flex rounded"
            >
              {{ row.topLabel }}
            </div>
          </div>
        </template>
      </vxe-column>

      <!-- Development -->
      <vxe-column title="产品开发期" min-width="200">
        <template #default="{ row }">
          <div v-if="row.dev && row.dev.sku" class="text-xs space-y-[10px]">
            <div class="flex items-center gap-2">
              <span class="text-[#8F959E]">SKU数量</span>
              <span class="font-semibold text-[#1F2329]">{{ row.dev.sku }}</span>
              <span class="text-[#00B42A]">{{ formatTrend(row.dev.skuTrend) }}</span>
            </div>
            <div v-if="row.dev.special" class="text-[#FF7D00] leading-5">
              {{ row.dev.special }}
            </div>
          </div>
        </template>
      </vxe-column>

      <!-- Introduction -->
      <vxe-column title="产品导入期" min-width="200">
        <template #default="{ row }">
          <div v-if="row.intro && row.intro.sku" class="text-xs space-y-[10px]">
            <div class="flex items-center gap-2">
              <span class="text-[#8F959E]">SKU数量</span>
              <span class="font-semibold text-[#1F2329]">{{ row.intro.sku }}</span>
              <span class="text-[#00B42A]">{{ formatTrend(row.intro.skuTrend) }}</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-[#8F959E]">销管额</span>
              <span class="font-semibold text-[#1F2329]">{{ row.intro.sales }}w</span>
              <span class="text-[#00B42A]">▲{{ row.intro.salesTrend }}%</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-[#8F959E]">销管量</span>
              <span class="font-semibold text-[#1F2329]">{{ row.intro.vol }}w</span>
              <span class="text-[#00B42A]">▲{{ row.intro.volTrend }}%</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-[#8F959E]">均价</span>
              <span class="font-semibold text-[#1F2329]">{{ row.intro.price }}</span>
              <span :class="getTrendColor(row.intro.priceTrend)">
                {{ formatTrend(row.intro.priceTrend) }}
              </span>
            </div>
          </div>
        </template>
      </vxe-column>

      <!-- Growth -->
      <vxe-column title="产品成长期" min-width="200">
        <template #default="{ row }">
          <div v-if="row.growth && row.growth.sku" class="text-xs space-y-[10px]">
            <div class="flex items-center gap-2">
              <span class="text-[#8F959E]">SKU数量</span>
              <span class="font-semibold text-[#1F2329]">{{ row.growth.sku }}</span>
              <span class="text-[#00B42A]">{{ formatTrend(row.growth.skuTrend) }}</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-[#8F959E]">销管额</span>
              <span class="font-semibold text-[#1F2329]">{{ row.growth.sales }}w</span>
              <span class="text-[#00B42A]">▲{{ row.growth.salesTrend }}%</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-[#8F959E]">销管量</span>
              <span class="font-semibold text-[#1F2329]">{{ row.growth.vol }}w</span>
              <span class="text-[#00B42A]">▲{{ row.growth.volTrend }}%</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-[#8F959E]">均价</span>
              <span class="font-semibold text-[#1F2329]">{{ row.growth.price }}</span>
              <span :class="getTrendColor(row.growth.priceTrend)">
                {{ formatTrend(row.growth.priceTrend) }}
              </span>
            </div>
          </div>
        </template>
      </vxe-column>

      <!-- Mature -->
      <vxe-column title="产品成熟期" min-width="200">
        <template #default="{ row }">
          <div v-if="row.mature && row.mature.sku" class="text-xs space-y-[10px]">
            <div class="flex items-center gap-2">
              <span class="text-[#8F959E]">SKU数量</span>
              <span class="font-semibold text-[#1F2329]">{{ row.mature.sku }}</span>
              <span class="text-[#00B42A]">{{ formatTrend(row.mature.skuTrend) }}</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-[#8F959E]">销管额</span>
              <span class="font-semibold text-[#1F2329]">{{ row.mature.sales }}w</span>
              <span class="text-[#00B42A]">▲{{ row.mature.salesTrend }}%</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-[#8F959E]">销管量</span>
              <span class="font-semibold text-[#1F2329]">{{ row.mature.vol }}w</span>
              <span class="text-[#00B42A]">▲{{ row.mature.volTrend }}%</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-[#8F959E]">均价</span>
              <span class="font-semibold text-[#1F2329]">{{ row.mature.price }}</span>
              <span :class="getTrendColor(row.mature.priceTrend)">
                {{ formatTrend(row.mature.priceTrend) }}
              </span>
            </div>
            <div v-if="row.mature.stock" class="flex items-center gap-2">
              <span class="text-[#8F959E]">库存周转</span>
              <span class="font-semibold text-[#1F2329]">{{ row.mature.stock }}</span>
              <span :class="getTrendColor(row.mature.stockTrend)">
                {{ formatTrend(row.mature.stockTrend) }}
              </span>
            </div>
          </div>
        </template>
      </vxe-column>

      <!-- Decline -->
      <vxe-column title="产品衰退期" min-width="200">
        <template #default="{ row }">
          <div v-if="row.decline && row.decline.sku" class="text-xs space-y-[10px]">
            <div class="flex items-center gap-2">
              <span class="text-[#8F959E]">SKU数量</span>
              <span class="font-semibold text-[#1F2329]">{{ row.decline.sku }}</span>
              <span class="text-[#00B42A]">{{ formatTrend(row.decline.skuTrend) }}</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-[#8F959E]">销管额</span>
              <span class="font-semibold text-[#1F2329]">{{ row.decline.sales }}w</span>
              <span class="text-[#00B42A]">▲{{ row.decline.salesTrend }}%</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-[#8F959E]">销管量</span>
              <span class="font-semibold text-[#1F2329]">{{ row.decline.vol }}w</span>
              <span class="text-[#00B42A]">▲{{ row.decline.volTrend }}%</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-[#8F959E]">均价</span>
              <span class="font-semibold text-[#1F2329]">{{ row.decline.price }}</span>
              <span :class="getTrendColor(row.decline.priceTrend)">
                {{ formatTrend(row.decline.priceTrend) }}
              </span>
            </div>
            <div v-if="row.decline.dead" class="flex items-center gap-2">
              <span class="text-[#8F959E]">呆滞SKU</span>
              <span class="font-semibold text-[#1F2329]">{{ row.decline.dead }}</span>
              <span :class="getTrendColor(row.decline.deadTrend)">
                {{ formatTrend(row.decline.deadTrend) }}
              </span>
            </div>
          </div>
        </template>
      </vxe-column>
    </vxe-table>
  </div>
</template>

<style lang="scss" scoped>
.cycle-table {
  --vxe-table-column-padding-default: 6px 6px;
  --vxe-table-row-line-height: 20px;
  --vxe-table-header-background-color: #fff;

  :deep(.vxe-header--column) {
    font-size: 12px;
    font-weight: 500;
    color: #646a73;
    border-bottom: 1px solid #dee0e3 !important;

    &:hover {
      background-color: #f5f7fa;
    }
  }

  :deep(.vxe-body--column) {
    font-size: 14px;
    vertical-align: top;
    color: #1f2329;
    border-bottom: 1px solid #ebeff5 !important;
  }

  :deep(.vxe-table--render-default .vxe-body--column) {
    line-height: 1.5;
  }
}

/* Dashed vertical lines between lifecycles if needed, but vxe-table border="none" removes all. 
   We can add them via CSS if we want strict match, but row border is handled by border-bottom above.
*/
</style>
```
