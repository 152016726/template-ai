<script setup lang="ts">
import { ref } from "vue";

defineOptions({
  name: "ChannelTable"
});

interface RowVO {
  id: string;
  name: string;
  count: number;
  countTrend: number;
  efficiency?: number;
  efficiencyTrend?: number;
  sales?: number;
  salesTrend?: number;
  avgPrice?: number;
  img?: string;
  parentId?: string;
  children?: RowVO[];
}

const tableData = ref<RowVO[]>([
  {
    id: "1",
    name: "全部",
    count: 600,
    countTrend: 50
  },
  {
    id: "2",
    name: "S级",
    count: 340,
    countTrend: -10,
    children: [
      {
        id: "2-1",
        name: "专卖店",
        count: 200,
        countTrend: 50,
        efficiency: 120,
        efficiencyTrend: 10
      },
      {
        id: "2-2",
        name: "联营店",
        count: 140,
        countTrend: -60
      }
    ]
  },
  {
    id: "3",
    name: "A级",
    count: 200,
    countTrend: 60,
    children: [
      {
        id: "3-1",
        name: "专卖店",
        count: 200,
        countTrend: 50,
        efficiency: 120,
        efficiencyTrend: 10
      },
      {
        id: "3-2",
        name: "联营店",
        count: 140,
        countTrend: -60
      }
    ]
  },
  {
    id: "4",
    name: "B级",
    count: 60,
    countTrend: 0,
    children: [
      {
        id: "4-1",
        name: "专卖店",
        count: 200,
        countTrend: 50,
        efficiency: 120,
        efficiencyTrend: 10
      },
      {
        id: "4-2",
        name: "联营店",
        count: 140,
        countTrend: -60
      }
    ]
  },
  {
    id: "5",
    name: "C级",
    count: 0,
    countTrend: 0,
    children: [
      {
        id: "5-1",
        name: "专卖店",
        count: 200,
        countTrend: 50,
        efficiency: 120,
        efficiencyTrend: 10
      },
      {
        id: "5-2",
        name: "联营店",
        count: 140,
        countTrend: -60
      }
    ]
  }
]);

const formatTrend = (val: number) => {
  if (val === 0) return "净增: 0家";
  return val > 0 ? `净增: ${val}家` : `净增: ${val}家`;
};

const getTrendClass = (val: number) => {
  if (val === 0) return "text-[#8F959E]";
  return val > 0 ? "text-[#00B42A]" : "text-[#F53F3F]";
};
</script>

<template>
  <div class="channel-table h-full bg-white p-4 pt-[0px]">
    <div class="text-sm font-medium text-[#1F2329] mb-4">门店总数</div>
    <vxe-table
      :data="tableData"
      border="none"
      :tree-config="{
        transform: false,
        rowField: 'id',
        parentField: 'parentId',
        expandRowKeys: ['2']
      }"
      :row-config="{ isHover: true }"
      align="left"
    >
      <vxe-column field="name" title="渠道" width="180" tree-node />

      <vxe-column title="门店数量" min-width="120">
        <template #default="{ row }">
          <div>
            <div class="font-medium text-[#1F2329]">{{ row.count }}家</div>
            <div class="text-xs" :class="getTrendClass(row.countTrend)">
              {{ formatTrend(row.countTrend) }}
            </div>
          </div>
        </template>
      </vxe-column>

      <vxe-column title="门店店效" min-width="120">
        <template #default="{ row }">
          <div v-if="row.efficiency !== undefined">
            <div class="text-[#1F2329]">{{ row.efficiency }}w</div>
          </div>
          <div v-else class="text-[#8F959E]">-</div>
        </template>
      </vxe-column>

      <vxe-column title="销售额" min-width="100" />
      <vxe-column title="均价" min-width="100" />
      <vxe-column title="库存" min-width="100" />
    </vxe-table>
  </div>
</template>

<style lang="scss" scoped>
:deep() {
  --vxe-table-column-padding-default: 6px 6px;
  --vxe-table-row-line-height: 20px;
  --vxe-table-header-background-color: #fff;
}

:deep(.vxe-header--column) {
  height: 40px !important;
  font-size: 14px;
  font-weight: 500;
  color: #646a73;
  background-color: #f7f8fa !important;
  border-bottom: 1px solid #dee0e3 !important;
}

:deep(.vxe-body--column) {
  font-size: 14px;
  vertical-align: middle !important;
  color: #1f2329;
  border-bottom: 1px solid #ebeff5 !important;
}
</style>
