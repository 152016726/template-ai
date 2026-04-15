<script setup lang="ts">
import { ref } from "vue";
import FilterForm from "../filterForm.vue";

defineOptions({ name: "PriceSegment" });

const tableData = ref([
  {
    priceRange: "整体市场",
    total: {
      amount: { val: 27102, pct: 16.7 },
      share: { val: "13.2%", pct: 2.2 },
      price: { val: 5113, pct: -2.9 },
      volume: { val: 6, pct: 0 }
    },
    midea: {
      amount: { val: 27102, pct: 16.7 },
      share: { val: "13.2%", pct: 2.2 },
      price: { val: 5113, pct: -2.9 },
      volume: { val: 6, pct: 0 }
    },
    haier: {
      amount: { val: 27102, pct: 16.7 },
      share: { val: "13.2%", pct: 2.2 },
      price: { val: 5113, pct: -2.9 },
      volume: { val: 6, pct: 0 }
    }
  },
  {
    priceRange: "1500-",
    total: {
      amount: { val: 26645, pct: -10.3 },
      share: { val: "13.0%", pct: -2.8 },
      price: { val: 5764, pct: 0.7 },
      volume: { val: 3, pct: -2 }
    },
    midea: {
      amount: { val: 26645, pct: -10.3 },
      share: { val: "13.0%", pct: -2.8 },
      price: { val: 5764, pct: 0.7 },
      volume: { val: 3, pct: -2 }
    },
    haier: {
      amount: { val: 26645, pct: -10.3 },
      share: { val: "13.0%", pct: -2.8 },
      price: { val: 5764, pct: 0.7 },
      volume: { val: 3, pct: -2 }
    }
  },
  {
    priceRange: "1500-2000",
    total: {
      amount: { val: 23017, pct: 2.0 },
      share: { val: "11.2%", pct: 0.3 },
      price: { val: 5764, pct: 0.7 },
      volume: { val: 3, pct: -2 }
    },
    midea: {
      amount: { val: 23017, pct: 2.0 },
      share: { val: "11.2%", pct: 0.3 },
      price: { val: 5764, pct: 0.7 },
      volume: { val: 3, pct: -2 }
    },
    haier: {
      amount: { val: 23017, pct: 2.0 },
      share: { val: "11.2%", pct: 0.3 },
      price: { val: 5764, pct: 0.7 },
      volume: { val: 3, pct: -2 }
    }
  },
  {
    priceRange: "2000-2500",
    total: {
      amount: { val: 20999, pct: 3.7 },
      share: { val: "10.2%", pct: -4.0 },
      price: { val: 5764, pct: 0.7 },
      volume: { val: 3, pct: -2 }
    },
    midea: {
      amount: { val: 20999, pct: 3.7 },
      share: { val: "10.2%", pct: -4.0 },
      price: { val: 5764, pct: 0.7 },
      volume: { val: 3, pct: -2 }
    },
    haier: {
      amount: { val: 20999, pct: 3.7 },
      share: { val: "10.2%", pct: -4.0 },
      price: { val: 5764, pct: 0.7 },
      volume: { val: 3, pct: -2 }
    }
  },
  {
    priceRange: "2500-3000",
    total: {
      amount: { val: 18478, pct: -0.6 },
      share: { val: "9.0%", pct: 0 },
      price: { val: 5764, pct: 0.7 },
      volume: { val: 3, pct: -2 }
    },
    midea: {
      amount: { val: 18478, pct: -0.6 },
      share: { val: "9.0%", pct: 0 },
      price: { val: 5764, pct: 0.7 },
      volume: { val: 3, pct: -2 }
    },
    haier: {
      amount: { val: 18478, pct: -0.6 },
      share: { val: "9.0%", pct: 0 },
      price: { val: 5764, pct: 0.7 },
      volume: { val: 3, pct: -2 }
    }
  },
  {
    priceRange: "3000-3500",
    total: {
      amount: { val: 18478, pct: -0.6 },
      share: { val: "9.0%", pct: 0 },
      price: { val: 5764, pct: 0.7 },
      volume: { val: 3, pct: -2 }
    },
    midea: {
      amount: { val: 18478, pct: -0.6 },
      share: { val: "9.0%", pct: 0 },
      price: { val: 5764, pct: 0.7 },
      volume: { val: 3, pct: -2 }
    },
    haier: {
      amount: { val: 18478, pct: -0.6 },
      share: { val: "9.0%", pct: 0 },
      price: { val: 5764, pct: 0.7 },
      volume: { val: 3, pct: -2 }
    }
  },
  {
    priceRange: "3500-4000",
    total: {
      amount: { val: 20999, pct: 3.7 },
      share: { val: "10.2%", pct: -4.0 },
      price: { val: 5764, pct: 0.7 },
      volume: { val: 3, pct: -2 }
    },
    midea: {
      amount: { val: 20999, pct: 3.7 },
      share: { val: "10.2%", pct: -4.0 },
      price: { val: 5764, pct: 0.7 },
      volume: { val: 3, pct: -2 }
    },
    haier: {
      amount: { val: 20999, pct: 3.7 },
      share: { val: "10.2%", pct: -4.0 },
      price: { val: 5764, pct: 0.7 },
      volume: { val: 3, pct: -2 }
    }
  },
  {
    priceRange: "4000-4500",
    total: {
      amount: { val: 18478, pct: -0.6 },
      share: { val: "9.0%", pct: 0 },
      price: { val: 5764, pct: 0.7 },
      volume: { val: 3, pct: -2 }
    },
    midea: {
      amount: { val: 18478, pct: -0.6 },
      share: { val: "9.0%", pct: 0 },
      price: { val: 5764, pct: 0.7 },
      volume: { val: 3, pct: -2 }
    },
    haier: {
      amount: { val: 18478, pct: -0.6 },
      share: { val: "9.0%", pct: 0 },
      price: { val: 5764, pct: 0.7 },
      volume: { val: 3, pct: -2 }
    }
  },
  {
    priceRange: "4500-5000",
    total: {
      amount: { val: 18478, pct: -0.6 },
      share: { val: "9.0%", pct: 0 },
      price: { val: 5764, pct: 0.7 },
      volume: { val: 3, pct: -2 }
    },
    midea: {
      amount: { val: 18478, pct: -0.6 },
      share: { val: "9.0%", pct: 0 },
      price: { val: 5764, pct: 0.7 },
      volume: { val: 3, pct: -2 }
    },
    haier: {
      amount: { val: 18478, pct: -0.6 },
      share: { val: "9.0%", pct: 0 },
      price: { val: 5764, pct: 0.7 },
      volume: { val: 3, pct: -2 }
    }
  }
]);

const headerStyle = {
  background: "#F2F3F5",
  color: "#4E5969",
  fontWeight: "normal",
  fontSize: "12px",
  textAlign: "center"
};
const cellStyle = { fontSize: "12px", color: "#1D2129", textAlign: "center" };
</script>

<template>
  <div class="price-segment">
    <!-- Filter -->
    <FilterForm class="mb-[30px]" />

    <div class="text-[14px] font-bold text-[#1D2129] mb-[12px]">价格段分布及变化</div>

    <!-- Table -->
    <vxe-table
      :data="tableData"
      show-overflow
      auto-resize
      :header-cell-style="headerStyle"
      :cell-style="cellStyle"
    >
      <vxe-column field="priceRange" title="品类" min-width="100" />

      <!-- 整体 -->
      <vxe-colgroup title="整体" align="center">
        <vxe-column field="total.amount.val" title="零售额（万）" min-width="120">
          <template #default="{ row }">
            <div class="flex flex-col">
              <span :class="row.total.amount.pct < 0 ? 'text-[#F53F3F]' : 'text-[#00B42A]'">
                {{ row.total.amount.val }}
              </span>
              <span
                class="text-[10px]"
                :class="row.total.amount.pct < 0 ? 'text-[#F53F3F]' : 'text-[#00B42A]'"
              >
                {{ row.total.amount.pct > 0 ? "+" : "" }}{{ row.total.amount.pct }}%
              </span>
            </div>
          </template>
        </vxe-column>
        <vxe-column field="total.share.val" title="市场占有率" min-width="120">
          <template #default="{ row }">
            <div class="flex flex-col">
              <span :class="row.total.share.pct < 0 ? 'text-[#F53F3F]' : 'text-[#00B42A]'">
                {{ row.total.share.val }}
              </span>
              <span
                class="text-[10px]"
                :class="row.total.share.pct < 0 ? 'text-[#F53F3F]' : 'text-[#00B42A]'"
              >
                {{ row.total.share.pct > 0 ? "+" : "" }}{{ row.total.share.pct }}%
              </span>
            </div>
          </template>
        </vxe-column>
        <vxe-column field="total.price.val" title="均价" min-width="120">
          <template #default="{ row }">
            <div class="flex flex-col">
              <span :class="row.total.price.pct < 0 ? 'text-[#F53F3F]' : 'text-[#00B42A]'">
                {{ row.total.price.val }}
              </span>
              <span
                class="text-[10px]"
                :class="row.total.price.pct < 0 ? 'text-[#F53F3F]' : 'text-[#00B42A]'"
              >
                {{ row.total.price.pct > 0 ? "+" : "" }}{{ row.total.price.pct }}%
              </span>
            </div>
          </template>
        </vxe-column>
        <vxe-column field="total.volume.val" title="零售量" min-width="120">
          <template #default="{ row }">
            <div class="flex flex-col">
              <span :class="row.total.volume.pct < 0 ? 'text-[#F53F3F]' : 'text-[#00B42A]'">
                {{ row.total.volume.val }}
              </span>
              <span
                class="text-[10px]"
                :class="row.total.volume.pct < 0 ? 'text-[#F53F3F]' : 'text-[#00B42A]'"
              >
                {{ row.total.volume.pct > 0 ? "+" : "" }}{{ row.total.volume.pct }}
              </span>
            </div>
          </template>
        </vxe-column>
      </vxe-colgroup>

      <!-- 美的 -->
      <vxe-colgroup title="美的" align="center">
        <vxe-column field="midea.amount.val" title="零售额（万）" min-width="120">
          <template #default="{ row }">
            <div class="flex flex-col">
              <span :class="row.midea.amount.pct < 0 ? 'text-[#F53F3F]' : 'text-[#00B42A]'">
                {{ row.midea.amount.val }}
              </span>
              <span
                class="text-[10px]"
                :class="row.midea.amount.pct < 0 ? 'text-[#F53F3F]' : 'text-[#00B42A]'"
              >
                {{ row.midea.amount.pct > 0 ? "+" : "" }}{{ row.midea.amount.pct }}%
              </span>
            </div>
          </template>
        </vxe-column>
        <vxe-column field="midea.share.val" title="市场占有率" min-width="120">
          <template #default="{ row }">
            <div class="flex flex-col">
              <span :class="row.midea.share.pct < 0 ? 'text-[#F53F3F]' : 'text-[#00B42A]'">
                {{ row.midea.share.val }}
              </span>
              <span
                class="text-[10px]"
                :class="row.midea.share.pct < 0 ? 'text-[#F53F3F]' : 'text-[#00B42A]'"
              >
                {{ row.midea.share.pct > 0 ? "+" : "" }}{{ row.midea.share.pct }}%
              </span>
            </div>
          </template>
        </vxe-column>
        <vxe-column field="midea.price.val" title="均价" min-width="120">
          <template #default="{ row }">
            <div class="flex flex-col">
              <span :class="row.midea.price.pct < 0 ? 'text-[#F53F3F]' : 'text-[#00B42A]'">
                {{ row.midea.price.val }}
              </span>
              <span
                class="text-[10px]"
                :class="row.midea.price.pct < 0 ? 'text-[#F53F3F]' : 'text-[#00B42A]'"
              >
                {{ row.midea.price.pct > 0 ? "+" : "" }}{{ row.midea.price.pct }}%
              </span>
            </div>
          </template>
        </vxe-column>
        <vxe-column field="midea.volume.val" title="零售量" min-width="120">
          <template #default="{ row }">
            <div class="flex flex-col">
              <span :class="row.midea.volume.pct < 0 ? 'text-[#F53F3F]' : 'text-[#00B42A]'">
                {{ row.midea.volume.val }}
              </span>
              <span
                class="text-[10px]"
                :class="row.midea.volume.pct < 0 ? 'text-[#F53F3F]' : 'text-[#00B42A]'"
              >
                {{ row.midea.volume.pct > 0 ? "+" : "" }}{{ row.midea.volume.pct }}
              </span>
            </div>
          </template>
        </vxe-column>
      </vxe-colgroup>

      <!-- 海尔 -->
      <vxe-colgroup title="海尔" align="center">
        <vxe-column field="haier.amount.val" title="零售额（万）" min-width="120">
          <template #default="{ row }">
            <div class="flex flex-col">
              <span :class="row.haier.amount.pct < 0 ? 'text-[#F53F3F]' : 'text-[#00B42A]'">
                {{ row.haier.amount.val }}
              </span>
              <span
                class="text-[10px]"
                :class="row.haier.amount.pct < 0 ? 'text-[#F53F3F]' : 'text-[#00B42A]'"
              >
                {{ row.haier.amount.pct > 0 ? "+" : "" }}{{ row.haier.amount.pct }}%
              </span>
            </div>
          </template>
        </vxe-column>
        <vxe-column field="haier.share.val" title="市场占有率" min-width="120">
          <template #default="{ row }">
            <div class="flex flex-col">
              <span :class="row.haier.share.pct < 0 ? 'text-[#F53F3F]' : 'text-[#00B42A]'">
                {{ row.haier.share.val }}
              </span>
              <span
                class="text-[10px]"
                :class="row.haier.share.pct < 0 ? 'text-[#F53F3F]' : 'text-[#00B42A]'"
              >
                {{ row.haier.share.pct > 0 ? "+" : "" }}{{ row.haier.share.pct }}%
              </span>
            </div>
          </template>
        </vxe-column>
        <vxe-column field="haier.price.val" title="均价" min-width="120">
          <template #default="{ row }">
            <div class="flex flex-col">
              <span :class="row.haier.price.pct < 0 ? 'text-[#F53F3F]' : 'text-[#00B42A]'">
                {{ row.haier.price.val }}
              </span>
              <span
                class="text-[10px]"
                :class="row.haier.price.pct < 0 ? 'text-[#F53F3F]' : 'text-[#00B42A]'"
              >
                {{ row.haier.price.pct > 0 ? "+" : "" }}{{ row.haier.price.pct }}%
              </span>
            </div>
          </template>
        </vxe-column>
      </vxe-colgroup>
    </vxe-table>
  </div>
</template>

<style lang="scss" scoped>
:deep(.vxe-table) {
  --vxe-table-border-color: #f2f3f5;
  --vxe-table-header-background-color: #f2f3f5;
  --vxe-table-row-hover-background-color: #f7f8fa;

  .vxe-table--header-wrapper .vxe-table--header-border-line {
    border-bottom: none;
  }
}
</style>
