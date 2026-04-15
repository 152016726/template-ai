<template>
  <div class="calendar-table-container">
    <div class="header mb-2.5">
      <span class="text-[#333] font-medium text-sm">每月项目上市日历</span>
    </div>
    <vxe-table
      border="inner"
      :data="tableData"
      :tree-config="{ transform: true, rowField: 'id', parentField: 'parentId', expandAll: true }"
      :row-config="{ height: 100 }"
      class="calendar-table"
      align="center"
    >
      <!-- Channel / Classification Tree Column -->
      <vxe-table-column field="name" title="渠道" width="180" align="left" fixed="left" tree-node>
        <template #default="{ row }">
          <span :class="row.parentId ? 'text-[#D9001B] font-medium' : 'font-bold text-[#333]'">
            {{ row.name }}
          </span>
        </template>
      </vxe-table-column>

      <!-- Year Plan Column -->
      <vxe-table-column
        field="yearPlan"
        title="全年规划"
        min-width="120"
        align="center"
        fixed="left"
      >
        <template #default="{ row }">
          <div class="flex flex-col items-center gap-1">
            <span class="text-[16px] font-bold text-[#333]">{{ row.yearPlan?.value || "-" }}</span>
            <span class="text-[12px] text-[#999]">目标: {{ row.yearPlan?.target || "-" }}</span>
            <span class="text-[12px] text-[#D9001B]">延期: {{ row.yearPlan?.delay || "-" }}</span>
          </div>
        </template>
      </vxe-table-column>

      <vxe-table-column
        v-for="month in months"
        :key="month.key"
        :field="month.key"
        :title="month.title"
        min-width="100"
      >
        <template #default="{ row }">
          <div v-if="row[month.key]" class="flex flex-col items-center gap-1">
            <span class="text-[16px] font-bold text-[#333]">{{ row[month.key].value }}</span>
            <span class="text-[12px] text-[#999]">目标: {{ row[month.key].target }}</span>
            <span class="text-[12px] text-[#D9001B]">延期: {{ row[month.key].delay }}</span>
          </div>
          <div v-else>-</div>
        </template>
      </vxe-table-column>
    </vxe-table>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

const months = [
  { key: "nov", title: "11月" },
  { key: "oct", title: "10月" },
  { key: "sep", title: "9月" },
  { key: "aug", title: "8月" },
  { key: "jul", title: "7月" },
  { key: "jun", title: "6月" },
  { key: "may", title: "5月" },
  { key: "apr", title: "4月" },
  { key: "mar", title: "3月" }
];

const tableData = ref([
  {
    id: "1",
    name: "线上",
    yearPlan: { value: 25, target: 120, delay: 2 },
    nov: { value: 25, target: 120, delay: 2 },
    oct: { value: 25, target: 120, delay: 2 },
    sep: { value: 25, target: 120, delay: 2 },
    aug: { value: 25, target: 120, delay: 2 },
    jul: { value: 25, target: 120, delay: 2 },
    jun: { value: 25, target: 120, delay: 2 },
    may: { value: 25, target: 120, delay: 2 }
  },
  {
    id: "2",
    parentId: "1",
    name: "燃热",
    yearPlan: { value: 25, target: 120, delay: 2 },
    nov: { value: 25, target: 120, delay: 2 },
    oct: { value: 25, target: 120, delay: 2 },
    sep: { value: 25, target: 120, delay: 2 },
    aug: { value: 25, target: 120, delay: 2 },
    jul: { value: 25, target: 120, delay: 2 },
    jun: { value: 25, target: 120, delay: 2 },
    may: { value: 25, target: 120, delay: 2 }
  },
  {
    id: "3",
    parentId: "1",
    name: "电热",
    yearPlan: { value: 25, target: 120, delay: 2 },
    nov: { value: 25, target: 120, delay: 2 },
    oct: { value: 25, target: 120, delay: 2 },
    sep: { value: 25, target: 120, delay: 2 },
    aug: { value: 25, target: 120, delay: 2 },
    jul: { value: 25, target: 120, delay: 2 },
    jun: { value: 25, target: 120, delay: 2 },
    may: { value: 25, target: 120, delay: 2 }
  }
]);
</script>

<style lang="scss" scoped>
.calendar-table {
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
