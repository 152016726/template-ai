<script setup lang="ts">
import { ref } from "vue";

defineOptions({ name: "SpecialResearch" });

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

const tableData = ref([
  { project: "项目1", count: 3324, competitor: "", opps: "", adopted: "" },
  { project: "项目2", count: 2000, competitor: "", opps: "", adopted: "" },
  { project: "项目3", count: 500, competitor: "", opps: "", adopted: "" },
  { project: "项目4", count: 1000, competitor: "", opps: "", adopted: "" },
  { project: "项目5", count: 500, competitor: "", opps: "", adopted: "" },
  { project: "项目6", count: 1000, competitor: "", opps: "", adopted: "" },
  { project: "项目7", count: 2000, competitor: "", opps: "", adopted: "" }
]);
</script>

<template>
  <div class="special-research">
    <!-- Stats -->
    <div class="flex items-center gap-[60px] mb-[30px]">
      <!-- Item 1 -->
      <div class="stat-item flex flex-col">
        <div class="text-[12px] text-[#4E5969]">调研次数</div>
        <div class="text-[28px] font-bold text-[#F53F3F] leading-none my-[10px]">
          200
          <span class="text-[16px] ml-[4px]">次</span>
        </div>
        <div class="flex items-center gap-[8px] text-[12px]">
          <span class="bg-[#F53F3F] text-white px-[4px] py-[1px] rounded-[2px] text-[10px]">
            未达成
          </span>
          <span class="text-[#86909C]">目标: 240次</span>
          <span class="text-[#86909C]">缺口: 40次</span>
        </div>
      </div>
      <!-- Item 2 -->
      <div class="stat-item flex flex-col">
        <div class="text-[12px] text-[#4E5969]">覆盖城市数量</div>
        <div class="text-[28px] font-bold text-[#F53F3F] leading-none my-[10px]">100</div>
        <div class="flex items-center gap-[8px] text-[12px]">
          <span class="bg-[#F53F3F] text-white px-[4px] py-[1px] rounded-[2px] text-[10px]">
            未达成
          </span>
          <span class="text-[#86909C]">目标: 200</span>
          <span class="text-[#86909C]">缺口: 100</span>
        </div>
      </div>
      <!-- Item 3 -->
      <div class="stat-item flex flex-col">
        <div class="text-[12px] text-[#4E5969]">发现机会点</div>
        <div class="text-[28px] font-bold text-[#00B42A] leading-none my-[10px]">20</div>
        <div class="flex items-center gap-[8px] text-[12px]">
          <span class="bg-[#00B42A] text-white px-[4px] py-[1px] rounded-[2px] text-[10px]">
            达成
          </span>
          <span class="text-[#86909C]">目标: 20</span>
          <span class="text-[#86909C]">缺口: 0</span>
        </div>
      </div>
      <!-- Item 4 -->
      <div class="stat-item flex flex-col">
        <div class="text-[12px] text-[#4E5969]">采纳数量</div>
        <div class="text-[28px] font-bold text-[#00B42A] leading-none my-[10px]">4</div>
        <div class="flex items-center gap-[8px] text-[12px]">
          <span class="bg-[#00B42A] text-white px-[4px] py-[1px] rounded-[2px] text-[10px]">
            达成
          </span>
          <span class="text-[#86909C]">目标: 4</span>
          <span class="text-[#86909C]">缺口: 0</span>
        </div>
      </div>
    </div>

    <!-- Filter -->
    <div class="flex items-center mb-[20px]">
      <span class="text-[12px] text-[#86909C] mr-[24px]">品类</span>
      <el-radio-group v-model="category" size="small">
        <el-radio label="燃热">燃热</el-radio>
        <el-radio label="电热">电热</el-radio>
        <el-radio label="烟机">烟机</el-radio>
        <el-radio label="灶具">灶具</el-radio>
      </el-radio-group>
    </div>

    <!-- Table -->
    <vxe-table
      :data="tableData"
      show-overflow
      auto-resize
      :header-cell-style="headerStyle"
      :cell-style="cellStyle"
    >
      <vxe-column field="project" title="项目" min-width="150" />
      <vxe-column field="count" title="次数" min-width="100" />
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
