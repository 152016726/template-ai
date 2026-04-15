<template>
  <div class="brand-table-container w-[800px]">
    <div class="table-header mb-[10px]">
      <span class="text-[14px] font-medium text-[#333333]">TOP50品牌</span>
    </div>
    <vxe-table
      :data="tableData"
      :max-height="maxHeight"
      :row-config="{ height: 60 }"
      stripe
      border="inner"
      class="brand-table"
    >
      <!-- 排名列 -->
      <vxe-table-column field="rank" title="排名" width="80" align="center">
        <template #default="{ row }">
          <div class="rank-cell">
            <span
              class="rank-number"
              :class="[
                getRankClass(row.rank),
                row.rankChange && getRankChangeClass(row.rankChange)
              ]"
            >
              {{ row.rank }}
            </span>
            <span
              v-if="row.rankChange"
              class="rank-change"
              :class="getRankChangeClass(row.rankChange)"
            >
              {{ formatRankChange(row.rankChange) }}
            </span>
          </div>
        </template>
      </vxe-table-column>

      <!-- 品牌列 -->
      <vxe-table-column field="brand" title="品牌" min-width="120" align="left">
        <template #default="{ row }">
          <span class="text-[14px] text-[#333333]">{{ row.brand }}</span>
        </template>
      </vxe-table-column>

      <!-- 零售额列 -->
      <vxe-table-column field="retailAmount" title="零售额（万）" min-width="140" align="right">
        <template #default="{ row }">
          <div class="amount-cell">
            <span class="amount-value text-[#06C913]">{{ formatNumber(row.retailAmount) }}</span>
            <span class="amount-percent text-[#ADADAD]">{{ row.retailPercent }}</span>
          </div>
        </template>
      </vxe-table-column>

      <!-- 市场占有率列 -->
      <vxe-table-column field="marketShare" title="市场占有率" min-width="140" align="right">
        <template #default="{ row }">
          <div class="share-cell">
            <span class="share-value" :class="getShareClass(row.marketShare)">
              {{ row.marketShare }}
            </span>
            <span class="share-change text-[#ADADAD]">{{ row.shareChange }}</span>
          </div>
        </template>
      </vxe-table-column>

      <!-- 均价列 -->
      <vxe-table-column field="avgPrice" title="均价" min-width="120" align="right">
        <template #default="{ row }">
          <div class="price-cell">
            <span class="price-value text-[#06C913]">{{ row.avgPrice }}</span>
            <span class="price-change text-[#ADADAD]">{{ row.priceChange }}</span>
          </div>
        </template>
      </vxe-table-column>

      <!-- 零售量列 -->
      <vxe-table-column field="retailVolume" title="零售量" min-width="120" align="right">
        <template #default="{ row }">
          <div class="volume-cell">
            <span class="volume-value text-[#06C913]">{{ formatNumber(row.retailVolume) }}</span>
            <span class="volume-change text-[#ADADAD]">{{ row.volumeChange }}</span>
          </div>
        </template>
      </vxe-table-column>
    </vxe-table>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

// 定义品牌数据接口
interface BrandData {
  rank: number; // 排名
  rankChange?: number; // 排名变化（正数上升，负数下降）
  brand: string; // 品牌名称
  retailAmount: number; // 零售额（万）
  retailPercent: string; // 零售额占比
  marketShare: string; // 市场占有率
  shareChange: string; // 市场占有率变化
  avgPrice: number; // 均价
  priceChange: string; // 均价变化
  retailVolume: number; // 零售量
  volumeChange: string; // 零售量变化
}

// 定义组件 Props 接口
interface Props {
  dataList?: BrandData[];
  maxHeight?: number | string;
}

const props = withDefaults(defineProps<Props>(), {
  dataList: () => [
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
    }
  ],
  maxHeight: 700
});

const tableData = computed(() => props.dataList);

// 格式化数字（添加千分位）
const formatNumber = (value: number): string => {
  if (value === undefined || value === null) return "-";
  return new Intl.NumberFormat("zh-CN").format(value);
};

// 格式化排名变化
const formatRankChange = (change: number): string => {
  if (change === 0) return "0";
  return change > 0 ? `+${change}` : `${change}`;
};

// 获取排名样式类
const getRankClass = (rank: number): string => {
  if (rank <= 3) return "rank-top3";
  return "";
};

// 获取排名变化样式类
const getRankChangeClass = (change: number): string => {
  if (change > 0) return "rank-up";
  if (change < 0) return "rank-down";
  return "rank-same";
};

// 获取市场占有率样式类
const getShareClass = (share: string): string => {
  const value = parseFloat(share);
  if (value >= 10) return "text-[#D9001B]";
  return "text-[#06C913]";
};
</script>

<style lang="scss" scoped>
.brand-table-container {
  .table-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .brand-table {
    :deep(*) {
      .vxe-table--header {
        background-color: #f5f5f5;

        .vxe-header--column {
          font-size: 12px;
          line-height: 20px;
          color: #646a73;
          background: #fff;

          &:hover {
            background-color: #f5f7fa;
          }
        }
      }

      .vxe-body--row {
        &.row--stripe {
          background-color: #fafafa;
        }
      }

      .vxe-table--border-line {
        border-color: #f0f0f0;
      }

      .vxe-header--gutter {
        background-color: #fff;
      }
    }
  }

  // 排名单元格
  .rank-cell {
    display: flex;
    flex-direction: column;
    gap: 2px;
    align-items: center;

    .rank-number {
      font-size: 14px;
      font-weight: 500;
      color: #333;

      &.rank-top3 {
        font-weight: 600;
        color: #d9001b;
      }
    }

    .rank-change {
      font-size: 12px;

      &.rank-up {
        color: #d9001b;
      }

      &.rank-down {
        color: #06c913;
      }

      &.rank-same {
        color: #adadad;
      }
    }
  }

  // 金额单元格
  .amount-cell,
  .share-cell,
  .price-cell,
  .volume-cell {
    display: flex;
    flex-direction: column;
    gap: 2px;
    align-items: flex-end;

    > span:first-child {
      font-size: 14px;
      font-weight: 500;
    }

    > span:last-child {
      font-size: 12px;
    }
  }
}
</style>
