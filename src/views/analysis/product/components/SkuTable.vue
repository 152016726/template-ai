<template>
  <div class="sku-table-container">
    <div class="table-header mb-[10px]">
      <span class="text-[14px] font-medium text-[#333333]">SKU效率</span>
    </div>
    <vxe-table
      border="inner"
      :data="tableData"
      :span-method="rowspanMethod"
      :row-config="{ isHover: true }"
      :max-height="maxHeight"
      class="sku-table"
      align="center"
    >
      <!-- 渠道 -->
      <vxe-table-column field="channel" title="渠道" width="80" />

      <!-- 品牌 -->
      <vxe-table-column field="brand" title="品牌" width="80" />

      <!-- 全年SKU -->
      <vxe-table-column field="yearSku" title="全年SKU" min-width="150">
        <template #default="{ row }">
          <div class="flex flex-col items-center">
            <span class="text-[#333] mb-1 font-medium">{{ row.yearSku ? row.yearSku : "" }}</span>
            <span v-if="row.yearSku" class="text-[#999] text-xs">
              新品: {{ row.newSku }} ({{ row.newSkuRate }})
            </span>
          </div>
        </template>
      </vxe-table-column>

      <!-- 销售额 -->
      <vxe-table-column field="salesAmount" title="销售额（万元）" min-width="180">
        <template #default="{ row }">
          <div class="flex flex-col items-center">
            <span class="text-[#333] mb-1 font-medium">{{ formatNumber(row.salesAmount) }}</span>
            <span v-if="row.salesAmount" class="text-[#999] text-xs">
              新品: {{ formatNumber(row.newSalesAmount) }} ({{ row.newSalesAmountRate }})
            </span>
          </div>
        </template>
      </vxe-table-column>

      <!-- 销售量 -->
      <vxe-table-column field="salesVolume" title="销售量（台）" min-width="180">
        <template #default="{ row }">
          <div class="flex flex-col items-center">
            <span class="text-[#333] mb-1 font-medium">{{ formatNumber(row.salesVolume) }}</span>
            <span v-if="row.salesVolume" class="text-[#999] text-xs">
              新品: {{ formatNumber(row.newSalesVolume) }} ({{ row.newSalesVolumeRate }})
            </span>
          </div>
        </template>
      </vxe-table-column>

      <!-- 额贡献 -->
      <vxe-table-column field="amountContrib" title="额贡献（万元）" min-width="120">
        <template #default="{ row }">
          <span>{{ formatNumber(row.amountContrib) }}</span>
        </template>
      </vxe-table-column>

      <!-- 量贡献 -->
      <vxe-table-column field="volumeContrib" title="量贡献" min-width="120">
        <template #default="{ row }">
          <span>{{ formatNumber(row.volumeContrib) }}</span>
        </template>
      </vxe-table-column>
    </vxe-table>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

interface Props {
  maxHeight?: number | string;
}

withDefaults(defineProps<Props>(), {
  maxHeight: "auto"
});

interface RowData {
  id: string;
  channel: string;
  brand: string;
  yearSku: number;
  newSku: number;
  newSkuRate: string;
  salesAmount: number;
  newSalesAmount: number;
  newSalesAmountRate: string;
  salesVolume: number;
  newSalesVolume: number;
  newSalesVolumeRate: string;
  amountContrib: number;
  volumeContrib: number;
}

const tableData = ref<RowData[]>([
  {
    id: "1",
    channel: "线上",
    brand: "美的",
    yearSku: 125,
    newSku: 35,
    newSkuRate: "28%",
    salesAmount: 152710,
    newSalesAmount: 57436,
    newSalesAmountRate: "47%",
    salesVolume: 1021000,
    newSalesVolume: 189139,
    newSalesVolumeRate: "31%",
    amountContrib: 1222,
    volumeContrib: 8169
  },
  {
    id: "2",
    channel: "线上",
    brand: "海尔",
    yearSku: 0,
    newSku: 0,
    newSkuRate: "0%",
    salesAmount: 0,
    newSalesAmount: 0,
    newSalesAmountRate: "0%",
    salesVolume: 0,
    newSalesVolume: 0,
    newSalesVolumeRate: "0%",
    amountContrib: 0,
    volumeContrib: 0
  },
  {
    id: "3",
    channel: "线上",
    brand: "林内",
    yearSku: 0,
    newSku: 0,
    newSkuRate: "0%",
    salesAmount: 0,
    newSalesAmount: 0,
    newSalesAmountRate: "0%",
    salesVolume: 0,
    newSalesVolume: 0,
    newSalesVolumeRate: "0%",
    amountContrib: 0,
    volumeContrib: 0
  },
  {
    id: "4",
    channel: "线上",
    brand: "万和",
    yearSku: 0,
    newSku: 0,
    newSkuRate: "0%",
    salesAmount: 0,
    newSalesAmount: 0,
    newSalesAmountRate: "0%",
    salesVolume: 0,
    newSalesVolume: 0,
    newSalesVolumeRate: "0%",
    amountContrib: 0,
    volumeContrib: 0
  },
  {
    id: "5",
    channel: "线上",
    brand: "万家乐",
    yearSku: 0,
    newSku: 0,
    newSkuRate: "0%",
    salesAmount: 0,
    newSalesAmount: 0,
    newSalesAmountRate: "0%",
    salesVolume: 0,
    newSalesVolume: 0,
    newSalesVolumeRate: "0%",
    amountContrib: 0,
    volumeContrib: 0
  },
  {
    id: "6",
    channel: "线下",
    brand: "美的",
    yearSku: 0,
    newSku: 0,
    newSkuRate: "0%",
    salesAmount: 0,
    newSalesAmount: 0,
    newSalesAmountRate: "0%",
    salesVolume: 0,
    newSalesVolume: 0,
    newSalesVolumeRate: "0%",
    amountContrib: 0,
    volumeContrib: 0
  },
  {
    id: "7",
    channel: "线下",
    brand: "海尔",
    yearSku: 0,
    newSku: 0,
    newSkuRate: "0%",
    salesAmount: 0,
    newSalesAmount: 0,
    newSalesAmountRate: "0%",
    salesVolume: 0,
    newSalesVolume: 0,
    newSalesVolumeRate: "0%",
    amountContrib: 0,
    volumeContrib: 0
  },
  {
    id: "8",
    channel: "线下",
    brand: "林内",
    yearSku: 0,
    newSku: 0,
    newSkuRate: "0%",
    salesAmount: 0,
    newSalesAmount: 0,
    newSalesAmountRate: "0%",
    salesVolume: 0,
    newSalesVolume: 0,
    newSalesVolumeRate: "0%",
    amountContrib: 0,
    volumeContrib: 0
  },
  {
    id: "9",
    channel: "线下",
    brand: "万和",
    yearSku: 0,
    newSku: 0,
    newSkuRate: "0%",
    salesAmount: 0,
    newSalesAmount: 0,
    newSalesAmountRate: "0%",
    salesVolume: 0,
    newSalesVolume: 0,
    newSalesVolumeRate: "0%",
    amountContrib: 0,
    volumeContrib: 0
  },
  {
    id: "10",
    channel: "线下",
    brand: "万家乐",
    yearSku: 0,
    newSku: 0,
    newSkuRate: "0%",
    salesAmount: 0,
    newSalesAmount: 0,
    newSalesAmountRate: "0%",
    salesVolume: 0,
    newSalesVolume: 0,
    newSalesVolumeRate: "0%",
    amountContrib: 0,
    volumeContrib: 0
  }
]);

const formatNumber = (value: number) => {
  if (!value) return "";
  return new Intl.NumberFormat("en-US").format(value);
};

const rowspanMethod = ({ row, _rowIndex, column, visibleData }: any) => {
  const fields = ["channel"];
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
.sku-table {
  :deep() {
    --vxe-table-column-padding-default: 6px 6px;
    --vxe-table-row-line-height: 20px;
    --vxe-table-header-background-color: #fff;
  }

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
