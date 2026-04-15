spanspan
<template>
  <p class="color-333333 text-[12px] leading-[18px] mb-[25px]">战略品销售占比</p>
  <div class="flex items-center mb-[25px]">
    <div class="w-[180px] h-[180px]">
      <PieChart :title="title" :rate="rate" />
    </div>
    <DataTable />
  </div>
</template>

<script lang="ts" setup>
import PieChart from "./pieChart.vue";
import DataTable from "./dataTable.vue";

const title = "战略品项";
const rate = 0.75;
</script>

<!-- <style lang="scss" scoped></style> -->
