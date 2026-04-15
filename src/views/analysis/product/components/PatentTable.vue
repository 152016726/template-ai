<template>
  <div class="patent-table-container">
    <vxe-table
      border="inner"
      :data="tableData"
      :tree-config="{ transform: true, rowField: 'id', parentField: 'parentId', expandAll: true }"
      :row-config="{ height: 70 }"
      class="patent-table"
      align="center"
    >
      <!-- Channel / Patent Type Tree Column -->
      <vxe-table-column field="name" title="渠道" tree-node min-width="180" align="left">
        <template #default="{ row }">
          <span class="text-[#333]">{{ row.name }}</span>
        </template>
      </vxe-table-column>

      <!-- Year Accumulate -->
      <vxe-table-column field="yearAccumulate" title="全年累计" min-width="100">
        <template #default="{ row }">
          <div class="flex flex-col items-center">
            <span class="text-[#333] font-medium">{{ row.yearAccumulate }}</span>
            <span class="text-[12px]" :class="getChangeClass(row.yearAccumulateYoy)">
              同比: {{ formatYoy(row.yearAccumulateYoy) }}
            </span>
          </div>
        </template>
      </vxe-table-column>

      <!-- Monthly YoYs -->
      <vxe-table-column
        v-for="month in months"
        :key="month.key"
        :field="month.key"
        :title="month.title"
        min-width="100"
      >
        <template #default="{ row }">
          <div v-if="row[month.key]" class="flex flex-col items-center">
            <!-- The image shows empty values for months, just red/green text? 
                      Wait, the image has EMPTY cells for most columns for sub-items.
                      Let's check the image.
                      The rows 'Zero Cold Water', 'Small Volume' etc. have values in 'Year Accumulate' but EMPTY in months? 
                      Actually the image shows for 'Invention Patent' and 'Utility Patent' rows there IS data. 
                      For 'Utility Patent' sub-rows (Zero Cold Water), there is data in Year Accumulate. 
                      Let's mock generic data. 
                 -->
            <!-- Based on image, it seems cells might be empty. I'll render if value exists. -->
            <span class="text-[#333] font-medium">{{ row[month.key]?.value || "-" }}</span>
            <!-- The image only shows one line for months? No... 
                      Ah, for the months columns in the image, strictly looking at them:
                      They seem to be empty in the screenshot. 
                      However, I should probably implement the structure to support them.
                      Wait, looking closely at the screenshot (Step 61):
                      Row 'Invention Patent': Year Acc: 10.2亿, YoY -61.59%. 11月同比: Empty.
                      Row 'Utility Patent': Year Acc: 10.2亿, YoY -61.59%. 
                      Row 'Zero Cold Water': Year Acc: 10.2亿, YoY -61.59%.
                      It seems the user removed monthly data or it's just not loaded?
                      Or maybe the columns are "11月同比" and the VALUE is the YoY itself?
                      The column headers are "11月同比", "10月同比".
                      The CONTENT should effectively be just the percentage?
                  -->
            <!-- Let's assume the column is showing a value and a yoy, or just one value. 
                      Given the header is "11月同比" (Nov YoY), the cell content is likely just the % change.
                      But standard tables usually show Value + YoY. 
                      Let's assume the cell data object has { value, yoy } but if header is YoY, maybe just show YoY.
                      However, to be safe and rich, I will display "Value" and "YoY" if available, or just what matches the existing style.
                      Let's look at the "Year Accumulate" column again. It has "10.2亿" and "同比: -61.59%".
                      The other columns are named "X月同比". This suggests the *value* in that column IS the YoY?
                      If so, I should display it as a percentage.
                      BUT, if it was just percentage, why wide columns?
                      Let's look at the empty space.
                      For now, I will use a generic slot that handles an object: { value: number, yoy: number }.
                      And I will leave them mostly empty as in the image substitute.
                 -->
          </div>
        </template>
      </vxe-table-column>
    </vxe-table>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

interface MonthData {
  value?: string;
  yoy?: number;
}

interface RowData {
  id: string;
  parentId?: string;
  name: string;
  yearAccumulate: string;
  yearAccumulateYoy: number;
  // Dynamic keys for months
  [key: string]: any;
}

const months = [
  { key: "nov", title: "11月同比" },
  { key: "oct", title: "10月同比" },
  { key: "sep", title: "9月同比" },
  { key: "aug", title: "8月同比" },
  { key: "jul", title: "7月同比" },
  { key: "jun", title: "6月同比" },
  { key: "may", title: "5月同比" },
  { key: "apr", title: "4月同比" }
];

const tableData = ref<RowData[]>([
  {
    id: "1",
    name: "发明专利",
    yearAccumulate: "10.2亿",
    yearAccumulateYoy: -61.99
  },
  {
    id: "2",
    name: "实用专利",
    yearAccumulate: "10.2亿",
    yearAccumulateYoy: -61.99
  },
  {
    id: "2-1",
    parentId: "2",
    name: "零冷水",
    yearAccumulate: "10.2亿",
    yearAccumulateYoy: -61.99
  },
  {
    id: "2-2",
    parentId: "2",
    name: "小体积",
    yearAccumulate: "10.2亿",
    yearAccumulateYoy: -61.99
  },
  {
    id: "2-3",
    parentId: "2",
    name: "养肤浴",
    yearAccumulate: "10.2亿",
    yearAccumulateYoy: -61.99
  },
  {
    id: "3",
    name: "外观专利",
    yearAccumulate: "10.2亿",
    yearAccumulateYoy: -61.99
  },
  {
    id: "4",
    name: "软著著作",
    yearAccumulate: "10.2亿",
    yearAccumulateYoy: -61.99
  }
]);

const getChangeClass = (val: number) => (val >= 0 ? "text-[#06C913]" : "text-[#D9001B]");

const formatYoy = (val: number) => {
  return (val > 0 ? "+" : "") + val + "%";
};
</script>

<style lang="scss" scoped>
.patent-table {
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
