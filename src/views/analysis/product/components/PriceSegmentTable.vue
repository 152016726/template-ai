<template>
  <div class="price-segment-table-container">
    <vxe-table
      border="inner"
      :data="tableData"
      :span-method="rowspanMethod"
      :row-config="{ height: 160 }"
      class="price-segment-table"
      align="left"
    >
      <!-- 品类 -->
      <vxe-table-column field="category" title="品类" width="80" align="center" />

      <!-- 渠道 -->
      <vxe-table-column field="channel" title="渠道" width="80" align="center" />

      <!-- 均价 -->
      <vxe-table-column field="avgPrice" title="均价" min-width="100">
        <template #default="{ row }">
          <div class="flex flex-col gap-2">
            <div class="flex items-center gap-2 text-[13px]">
              <span class="text-[#666]">{{ row.brandName }}:</span>
              <span class="font-medium text-[#333]">{{ row.brandPrice }}</span>
              <span :class="getChangeClass(row.brandChange)">
                <span class="mr-[1px]">{{ row.brandChange > 0 ? "▲" : "▼" }}</span>
                {{ Math.abs(row.brandChange) }}%
              </span>
            </div>
            <div
              class="bg-[#F5F5F5] px-2 py-1 inline-block w-fit text-[12px] rounded-[2px] text-[#666]"
            >
              行业: {{ row.industryPrice }}
            </div>
          </div>
        </template>
      </vxe-table-column>

      <!-- 竞品均价 (Hidden Title in Image, effectively 'Competitor Prices') -->
      <vxe-table-column field="competitors" title="" min-width="100">
        <template #header>
          <span>&nbsp;</span>
        </template>
        <template #default="{ row }">
          <div class="flex flex-col gap-[6px] text-[12px]">
            <div
              v-for="(item, index) in row.competitors"
              :key="index"
              class="flex items-center gap-2"
            >
              <span class="text-[#999] w-[36px]">{{ item.name }}:</span>
              <span class="text-[#333] w-[36px]">{{ item.price }}</span>
              <span :class="getChangeClass(item.change)">
                <span class="mr-[1px]">{{ item.change > 0 ? "▲" : "▼" }}</span>
                {{ Math.abs(item.change) }}%
              </span>
            </div>
          </div>
        </template>
      </vxe-table-column>

      <!-- 价格段份额 -->
      <vxe-table-column field="priceSegments" title="价格段份额" min-width="150">
        <template #default="{ row }">
          <div class="flex flex-col gap-[6px] text-[12px]">
            <div
              v-for="(item, index) in row.priceSegments"
              :key="index"
              class="flex items-center gap-2"
            >
              <span class="text-[#999] min-w-[80px]">[{{ item.range }}]:</span>
              <span class="text-[#333] font-medium w-[30px]">{{ item.share }}%</span>
              <span :class="getChangeClass(item.change)">
                <span class="mr-[1px]">{{ item.change > 0 ? "▲" : "▼" }}</span>
                {{ Math.abs(item.change) }}%
              </span>
            </div>
          </div>
        </template>
      </vxe-table-column>

      <!-- 万家乐价格段份额 -->
      <vxe-table-column
        field="wanjialeShare"
        title="万家乐价格段份额"
        min-width="150"
        align="center"
      >
        <template #default>
          <!-- Empty column as per image -->
        </template>
      </vxe-table-column>
    </vxe-table>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

interface Competitor {
  name: string;
  price: number;
  change: number;
}

interface PriceSegment {
  range: string;
  share: number;
  change: number;
}

interface RowData {
  id: string;
  category: string;
  channel: string;
  brandName: string;
  brandPrice: number;
  brandChange: number;
  industryPrice: number;
  competitors: Competitor[];
  priceSegments: PriceSegment[];
}

const tableData = ref<RowData[]>([
  {
    id: "1",
    category: "燃热",
    channel: "线上",
    brandName: "万家乐",
    brandPrice: 1266,
    brandChange: 18,
    industryPrice: 1684,
    competitors: [
      { name: "万和", price: 1326, change: 18 },
      { name: "华帝", price: 1390, change: 22 },
      { name: "美的", price: 1520, change: 22 },
      { name: "海尔", price: 1520, change: 22 }
    ],
    priceSegments: [
      { range: "1000-1500", share: 13, change: 1.4 },
      { range: "1500-2000", share: 13, change: 1.4 },
      { range: "2000-2500", share: 21, change: -1.4 },
      { range: "2500-3000", share: 13, change: -1.4 },
      { range: "3000+", share: 21, change: -1.4 }
    ]
  },
  {
    id: "2",
    category: "燃热",
    channel: "线下",
    brandName: "万家乐",
    brandPrice: 2840,
    brandChange: 18.4,
    industryPrice: 3572,
    competitors: [
      { name: "万和", price: 1326, change: 18.4 },
      { name: "华帝", price: 1390, change: 22.4 },
      { name: "美的", price: 1520, change: 22.4 },
      { name: "海尔", price: 1520, change: 22.4 }
    ],
    priceSegments: [
      { range: "1000-1500", share: 13, change: 1.4 },
      { range: "1500-2000", share: 13, change: 1.4 },
      { range: "2000-2500", share: 21, change: -1.4 },
      { range: "2500-3000", share: 13, change: 1.4 },
      { range: "3000+", share: 21, change: -1.4 }
    ]
  },
  {
    id: "3",
    category: "电热",
    channel: "线上",
    brandName: "万家乐",
    brandPrice: 1266,
    brandChange: 18.4,
    industryPrice: 1684,
    competitors: [
      { name: "万和", price: 1326, change: 18.4 },
      { name: "华帝", price: 1390, change: 22.4 },
      { name: "美的", price: 1520, change: 22.4 },
      { name: "海尔", price: 1520, change: 22.4 }
    ],
    priceSegments: [
      { range: "1000-1500", share: 13, change: 1.4 },
      { range: "1500-2000", share: 13, change: 1.4 },
      { range: "2000-2500", share: 21, change: -1.4 },
      { range: "2500-3000", share: 13, change: 1.4 },
      { range: "3000+", share: 21, change: -1.4 }
    ]
  },
  {
    id: "4",
    category: "电热",
    channel: "线下",
    brandName: "万家乐",
    brandPrice: 1266,
    brandChange: 18.4,
    industryPrice: 1684,
    competitors: [
      { name: "万和", price: 1326, change: 18.4 },
      { name: "华帝", price: 1390, change: 22.4 },
      { name: "美的", price: 1520, change: 22.4 },
      { name: "海尔", price: 1520, change: 22.4 }
    ],
    priceSegments: [
      { range: "1000-1500", share: 13, change: 1.4 },
      { range: "1500-2000", share: 13, change: 1.4 },
      { range: "2000-2500", share: 21, change: -1.4 },
      { range: "2500-3000", share: 13, change: 1.4 },
      { range: "3000+", share: 21, change: -1.4 }
    ]
  },
  {
    id: "5",
    category: "烟机",
    channel: "线上",
    brandName: "万家乐",
    brandPrice: 1266,
    brandChange: 18.4,
    industryPrice: 1684,
    competitors: [
      { name: "万和", price: 1326, change: 18.4 },
      { name: "华帝", price: 1390, change: 22.4 },
      { name: "美的", price: 1520, change: 22.4 },
      { name: "海尔", price: 1520, change: 22.4 }
    ],
    priceSegments: [
      { range: "1000-1500", share: 13, change: 1.4 },
      { range: "1500-2000", share: 13, change: 1.4 },
      { range: "2000-2500", share: 21, change: -1.4 },
      { range: "2500-3000", share: 13, change: 1.4 },
      { range: "3000+", share: 21, change: -1.4 }
    ]
  },
  {
    id: "6",
    category: "烟机",
    channel: "线下",
    brandName: "万家乐",
    brandPrice: 1266,
    brandChange: 18.4,
    industryPrice: 1684,
    competitors: [
      { name: "万和", price: 1326, change: 18.4 },
      { name: "华帝", price: 1390, change: 22.4 },
      { name: "美的", price: 1520, change: 22.4 },
      { name: "海尔", price: 1520, change: 22.4 }
    ],
    priceSegments: [
      { range: "1000-1500", share: 13, change: 1.4 },
      { range: "1500-2000", share: 13, change: 1.4 },
      { range: "2000-2500", share: 21, change: -1.4 },
      { range: "2500-3000", share: 13, change: 1.4 },
      { range: "3000+", share: 21, change: -1.4 }
    ]
  }
]);

const getChangeClass = (change: number) => {
  return change >= 0 ? "text-[#06C913]" : "text-[#D9001B]";
};

// Row merging for 'category'
const rowspanMethod = ({ row, _rowIndex, column, visibleData }: any) => {
  const fields = ["category"];
  const cellValue = row[column.field];
  if (cellValue && fields.includes(column.field)) {
    const prevRow = visibleData[_rowIndex - 1];
    let nextRow = visibleData[_rowIndex + 1];
    if (prevRow && prevRow[column.field] === cellValue) {
      return { rowspan: 0, colspan: 0 };
    } else {
      let countRowspan = 1;
      while (nextRow && nextRow[column.field] === cellValue) {
        nextRow = visibleData[++countRowspan + _rowIndex];
      }
      if (countRowspan > 1) {
        return { rowspan: countRowspan, colspan: 1 };
      }
    }
  }
};
</script>

<style lang="scss" scoped>
.price-segment-table {
  :deep(.vxe-header--column) {
    font-size: 12px;
    line-height: 20px;
    color: #646a73;
    background-color: #fff;

    &:hover {
      background-color: #f5f7fa;
    }
  }
}
</style>
