<script setup lang="ts">
import { ref } from "vue";

defineOptions({ name: "UserExperience" });

const category = ref("燃热");

const headerStyle = {
  background: "#F2F3F5",
  color: "#4E5969",
  fontWeight: "normal",
  fontSize: "12px"
};

const cellStyle = {
  fontSize: "12px",
  color: "#1D2129"
};

const treeData = ref([
  {
    product: "产品1",
    count: 3324,
    children: []
  },
  {
    product: "产品2",
    count: 2000,
    children: [
      { product: "重庆", count: 500 },
      { product: "成都", count: 1000 },
      { product: "资阳", count: 500 }
    ]
  },
  {
    product: "产品3",
    count: 1000,
    children: []
  },
  {
    product: "产品4",
    count: 2000,
    children: []
  }
]);
</script>

<template>
  <div class="user-experience">
    <!-- Filter -->
    <div class="flex items-center mb-[30px]">
      <span class="text-[12px] text-[#86909C] mr-[24px]">品类</span>
      <el-radio-group v-model="category" size="small">
        <el-radio label="燃热">燃热</el-radio>
        <el-radio label="电热">电热</el-radio>
        <el-radio label="烟机">烟机</el-radio>
        <el-radio label="灶具">灶具</el-radio>
      </el-radio-group>
    </div>

    <!-- Stats -->
    <div class="flex items-center gap-[80px] mb-[30px]">
      <div class="stat-item flex flex-col">
        <div class="text-[12px] text-[#4E5969] mb-[8px]">产品数</div>
        <div class="text-[28px] font-bold text-[#1D2129] leading-none">23</div>
      </div>
      <div class="stat-item flex flex-col">
        <div class="text-[12px] text-[#4E5969] mb-[8px]">参与体验人次</div>
        <div class="text-[28px] font-bold text-[#1D2129] leading-none">100</div>
      </div>
      <div class="stat-item flex flex-col">
        <div class="text-[12px] text-[#4E5969] mb-[8px]">发现问题点数</div>
        <div class="text-[28px] font-bold text-[#1D2129] leading-none">367</div>
      </div>
      <div class="stat-item flex flex-col">
        <div class="text-[12px] text-[#4E5969] mb-[8px]">关闭问题点数</div>
        <div class="text-[28px] font-bold text-[#1D2129] leading-none">100</div>
      </div>
    </div>

    <!-- Table -->
    <vxe-table
      :data="treeData"
      :tree-config="{ children: 'children', expandAll: true }"
      show-overflow
      auto-resize
      :header-cell-style="headerStyle"
      :cell-style="cellStyle"
    >
      <vxe-column field="product" title="产品" tree-node min-width="200" />
      <vxe-column field="count" title="次数" min-width="100" />
      <vxe-column field="our" title="本品闭环人次" min-width="120" />
      <vxe-column field="competitor" title="竞品闭环人次" min-width="120" />
      <vxe-column field="opps" title="发现机会点" min-width="100" />
      <vxe-column field="adopted" title="采纳数量" min-width="100" />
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
