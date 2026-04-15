<script setup lang="ts">
import { ref } from "vue";

defineOptions({ name: "MarketMind" });

const channel = ref("小红书");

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

const leftData = ref([
  {
    keyword: "小体积",
    vatti: "top 1",
    vanward: "top 4",
    midea: "",
    haier: "",
    fotile: "",
    robam: "",
    sacon: ""
  },
  {
    keyword: "养肤浴",
    vatti: "",
    vanward: "",
    midea: "",
    haier: "",
    fotile: "",
    robam: "",
    sacon: ""
  },
  {
    keyword: "活水微导",
    vatti: "",
    vanward: "",
    midea: "",
    haier: "",
    fotile: "",
    robam: "",
    sacon: ""
  },
  {
    keyword: "化油洗",
    vatti: "",
    vanward: "",
    midea: "",
    haier: "",
    fotile: "",
    robam: "",
    sacon: ""
  }
]);

const rightData = ref([
  { keyword: "万家乐小体积", magnitude: "", yoy: "", mom: "" },
  { keyword: "万家乐养肤浴", magnitude: "", yoy: "", mom: "" },
  { keyword: "万家乐活水微导", magnitude: "", yoy: "", mom: "" },
  { keyword: "万家乐化油洗", magnitude: "", yoy: "", mom: "" }
]);
</script>

<template>
  <div class="market-mind">
    <!-- Filter -->
    <div class="flex items-center mb-[20px]">
      <span class="text-[12px] text-[#86909C] mr-[24px]">渠道</span>
      <el-radio-group v-model="channel" size="small">
        <el-radio label="小红书">小红书</el-radio>
        <el-radio label="抖音">抖音</el-radio>
        <el-radio label="天猫">天猫</el-radio>
        <el-radio label="京东">京东</el-radio>
      </el-radio-group>
    </div>

    <!-- Layout -->
    <div class="flex gap-[40px]">
      <!-- Left Table -->
      <div class="w-[55%]">
        <div class="text-[14px] font-bold text-[#1D2129] mb-[12px]">搜索词排名</div>
        <vxe-table
          :data="leftData"
          show-overflow
          auto-resize
          :header-cell-style="headerStyle"
          :cell-style="cellStyle"
        >
          <vxe-column field="keyword" title="搜索词" min-width="120" />
          <vxe-column field="vatti" title="万家乐" min-width="80" />
          <vxe-column field="vanward" title="万和" min-width="80" />
          <vxe-column field="midea" title="美的" min-width="80" />
          <vxe-column field="haier" title="海尔" min-width="80" />
          <vxe-column field="fotile" title="方太" min-width="80" />
          <vxe-column field="robam" title="老板" min-width="80" />
          <vxe-column field="sacon" title="帅康" min-width="80" />
        </vxe-table>
      </div>

      <!-- Right Table -->
      <div class="w-[45%] pl-[20px] border-l border-[#F2F3F5]">
        <div class="flex items-center justify-between mb-[12px]">
          <div class="text-[14px] font-bold text-[#1D2129]">万家乐产品特性搜索词</div>
          <div class="text-[12px] text-[#D9001B] cursor-pointer">+ 对比</div>
        </div>
        <vxe-table
          :data="rightData"
          show-overflow
          auto-resize
          :header-cell-style="headerStyle"
          :cell-style="cellStyle"
        >
          <vxe-column field="keyword" title="搜索词" min-width="150" />
          <vxe-column field="magnitude" title="量级" min-width="80" align="right" />
          <vxe-column field="yoy" title="同比" min-width="80" align="right" />
          <vxe-column field="mom" title="环比" min-width="80" align="right" />
        </vxe-table>
      </div>
    </div>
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
