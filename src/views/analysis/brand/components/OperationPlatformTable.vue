<script setup lang="ts">
import { ref } from "vue";

interface OperationRow {
  id: string;
  name: string;
  iconBg: string; // Hex color

  // Column 1
  payBuyers: string;
  payBuyersTrend: string;
  payBuyersTrendUp: boolean;

  // Column 2
  shopConvRate: string;
  shopConvRateTrend: string;
  shopConvRateTrendUp: boolean;
  visitors1: string;

  // Column 3
  addCartRate: string;
  addCartRateTrend: string;
  addCartRateTrendUp: boolean;
  visitors2: string;
}

const listData = ref<OperationRow[]>([
  {
    id: "douyin",
    name: "抖音",
    iconBg: "#000000",
    payBuyers: "590.82w",
    payBuyersTrend: "-22.4%",
    payBuyersTrendUp: false,
    shopConvRate: "10.4%",
    shopConvRateTrend: "+2.4%",
    shopConvRateTrendUp: false, // Red in image despite +? Often implies failure to meet target or + is bad? Wait, usually + green, - red. In generic summary + red could mean 'increase in bad metric' OR 'red color scheme for primary'. In previous BrandRankTable + was green.
    // In GoodService, +2.52% was green.
    // In the image provided for GoodOperation:
    // "590.82w -22.4%" -> -22.4% is RED.
    // "10.4% +2.4%" -> +2.4% is RED.
    // This implies that for these metrics, maybe the color scheme is just RED for highlighting? Or maybe they are all 'bad' trends?
    // Or maybe the user just uses Red for text?
    // Actually in the top metrics, "同比: 8.52%" is Red. "同比: -8.52%" is Red.
    // It seems RED is the dominant color for numbers in this specific design snippet (metrics and table).
    // Let's stick to the visual: Red for everything?
    // Wait, in GoodProduct, +16.7% was Green.
    // Let's look closer at GoodOperation image.
    // "品牌曝光率 20% 同比: 8.52% (Red)" -> Unfulfilled (Red Badge).
    // "会员 456.3万 同比: -8.52% (Red)" -> Unfulfilled (Red Badge).
    // Table:
    // 590.82w -22.4% (Red)
    // 10.4% +2.4% (Red)
    // 10.4% +2.4% (Red)
    // It seems in this specific module, the text is generally red, possibly because statuses are "Unfulfilled" (Red).
    // However, usually trend colors are semantic.
    // If I use my `getTrendClass` I might get Green for +.
    // I will stick to what the image shows: Red.
    // But to be safe and reusable, I'll add a property or just hardcode if it looks static.
    // Actually, let's look at the previous `GoodProductMetric`. Unfulfilled -> Red Trend?
    // "同比: -0.52%" was Red in GoodProductMetric for "Premium Capability".
    // I'll make them all Red as per image for now, or controllable.
    visitors1: "5900.92w",
    addCartRate: "10.4%",
    addCartRateTrend: "+2.4%",
    addCartRateTrendUp: false,
    visitors2: "5900.92w"
  },
  {
    id: "tmall",
    name: "天猫",
    iconBg: "#FF0036",
    payBuyers: "590.82w",
    payBuyersTrend: "-22.4%",
    payBuyersTrendUp: false,
    shopConvRate: "10.4%",
    shopConvRateTrend: "+2.4%",
    shopConvRateTrendUp: false,
    visitors1: "5900.92w",
    addCartRate: "10.4%",
    addCartRateTrend: "+2.4%",
    addCartRateTrendUp: false,
    visitors2: "5900.92w"
  },
  {
    id: "jd",
    name: "京东",
    iconBg: "#E1251B",
    payBuyers: "590.82w",
    payBuyersTrend: "-22.4%",
    payBuyersTrendUp: false,
    shopConvRate: "10.4%",
    shopConvRateTrend: "+2.4%",
    shopConvRateTrendUp: false,
    visitors1: "5900.92w",
    addCartRate: "10.4%",
    addCartRateTrend: "+2.4%",
    addCartRateTrendUp: false,
    visitors2: "5900.92w"
  }
]);

// In this specific design, the trends seem all Red (#D9001B) regardless of sign in the screenshot.
// Or maybe I am misinterpreting.
// "同比: 8.52%" in top left is Red.
// "同比: -8.52%" in top right is Red.
// So I will force Red.
const trendColor = "#D9001B";
</script>

<template>
  <div class="operation-platform-table">
    <vxe-table :data="listData" border="none" :show-header="true" align="left">
      <!-- Icon Column -->
      <vxe-column width="60">
        <template #default="{ row }">
          <i :class="['i-svg:' + row.id, 'text-[36px]']" />
        </template>
      </vxe-column>

      <!-- Pay Buyers -->
      <vxe-column title="支付买家数" min-width="150">
        <template #default="{ row }">
          <div class="py-2">
            <span class="font-bold text-[#333]">{{ row.payBuyers }}</span>
            <span class="ml-2 text-xs" :style="{ color: trendColor }">
              {{ row.payBuyersTrend }}
            </span>
          </div>
        </template>
      </vxe-column>

      <!-- Shop Conv Rate -->
      <vxe-column title="店铺转化率" min-width="150">
        <template #default="{ row }">
          <div class="py-2">
            <div>
              <span class="font-bold text-[#333]">{{ row.shopConvRate }}</span>
              <span class="ml-2 text-xs" :style="{ color: trendColor }">
                {{ row.shopConvRateTrend }}
              </span>
            </div>
            <div class="text-[#999] text-xs mt-1">访客数 {{ row.visitors1 }}</div>
          </div>
        </template>
      </vxe-column>

      <!-- Add Cart Rate -->
      <vxe-column title="店铺加购率支付转化率" min-width="180">
        <template #default="{ row }">
          <div class="py-2">
            <div>
              <span class="font-bold text-[#333]">{{ row.addCartRate }}</span>
              <span class="ml-2 text-xs" :style="{ color: trendColor }">
                {{ row.addCartRateTrend }}
              </span>
            </div>
            <div class="text-[#999] text-xs mt-1">访客数 {{ row.visitors2 }}</div>
          </div>
        </template>
      </vxe-column>
    </vxe-table>
  </div>
</template>

<style scoped>
:deep(.vxe-header--column) {
  font-size: 12px;
  font-weight: normal;
  color: #999;
  background-color: transparent !important;
  border-bottom: 1px solid #f0f0f0 !important;
}

:deep(.vxe-body--column) {
  vertical-align: top !important;
  border-bottom: 1px solid #f0f0f0 !important;
}

:deep(.vxe-table--render-default .vxe-body--row.row--hover) {
  background-color: transparent;
}

:deep(.vxe-table--border-line) {
  display: none;
}
</style>
