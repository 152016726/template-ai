<script setup lang="ts">
import { ref } from "vue";

defineOptions({ name: "UserEvaluation" });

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

const leftData = ref([
  {
    product: "产品1",
    count: 3324,
    hasTrend: true,
    children: []
  },
  {
    product: "产品2",
    count: 2000,
    hasTrend: true,
    children: [
      { product: "产品问题", count: 500, hasTrend: true },
      { product: "物流问题", count: 1000, hasTrend: true },
      { product: "服务问题", count: 500, hasTrend: true }
    ]
  },
  {
    product: "产品3",
    count: 1000,
    hasTrend: true,
    children: []
  },
  {
    product: "产品4",
    count: 2000,
    hasTrend: true,
    children: []
  }
]);

const rightData = ref([
  {
    group: "烹饪中心",
    product: "CXW-280-L5C1",
    desc: "面板按键经常失灵，极度不灵敏问题",
    status: "进行中",
    date: "2023/12/20"
  }
]);
</script>

<template>
  <div class="user-evaluation">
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

    <!-- Stats -->
    <div class="stat-container flex items-end mb-[30px] gap-[24px]">
      <div class="stat-item flex flex-col">
        <div class="text-[12px] text-[#86909C] mb-[8px]">差评数</div>
        <div class="flex items-baseline gap-[8px]">
          <span class="text-[28px] font-bold text-[#1D2129] leading-none">8300</span>
          <span class="text-[12px] text-[#86909C]">
            环比:
            <span class="text-[#00B42A]">-300</span>
          </span>
        </div>
      </div>
      <div class="text-[20px] font-bold text-[#1D2129] mb-[4px]">=</div>
      <div class="stat-item flex flex-col">
        <div class="text-[12px] text-[#86909C] mb-[8px]">产品差评数</div>
        <div class="flex items-baseline gap-[8px]">
          <span class="text-[28px] font-bold text-[#1D2129] leading-none">1300</span>
          <span class="text-[12px] text-[#86909C]">
            环比:
            <span class="text-[#00B42A]">-100</span>
          </span>
        </div>
      </div>
      <div class="text-[20px] font-bold text-[#1D2129] mb-[4px]">+</div>
      <div class="stat-item flex flex-col">
        <div class="text-[12px] text-[#86909C] mb-[8px]">物流差评数</div>
        <div class="flex items-baseline gap-[8px]">
          <span class="text-[28px] font-bold text-[#1D2129] leading-none">3000</span>
          <span class="text-[12px] text-[#86909C]">
            环比:
            <span class="text-[#00B42A]">-100</span>
          </span>
        </div>
      </div>
      <div class="text-[20px] font-bold text-[#1D2129] mb-[4px]">+</div>
      <div class="stat-item flex flex-col">
        <div class="text-[12px] text-[#86909C] mb-[8px]">服务差评数</div>
        <div class="flex items-baseline gap-[8px]">
          <span class="text-[28px] font-bold text-[#1D2129] leading-none">4000</span>
          <span class="text-[12px] text-[#86909C]">
            环比:
            <span class="text-[#00B42A]">-100</span>
          </span>
        </div>
      </div>
    </div>

    <!-- Layout -->
    <div class="flex gap-[20px]">
      <!-- Left Table -->
      <div class="w-[35%]">
        <vxe-table
          :data="leftData"
          :tree-config="{ children: 'children', expandAll: true }"
          show-overflow
          auto-resize
          :header-cell-style="headerStyle"
          :cell-style="cellStyle"
        >
          <vxe-column field="product" title="产品" tree-node min-width="120" />
          <vxe-column field="count" title="差评数" min-width="80" align="center" />
          <vxe-column field="trend" title="趋势" min-width="80" align="center">
            <template #default="{ row }">
              <div v-if="row.hasTrend" class="flex justify-center">
                <svg
                  width="24"
                  height="12"
                  viewBox="0 0 24 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1 9.5L6.5 4L11.5 7.5L20 1"
                    stroke="#F53F3F"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </template>
          </vxe-column>
        </vxe-table>
      </div>

      <!-- Right Table -->
      <div class="w-[65%]">
        <vxe-table
          :data="rightData"
          show-overflow
          auto-resize
          :header-cell-style="headerStyle"
          :cell-style="cellStyle"
        >
          <vxe-column field="group" title="项目组" min-width="100" />
          <vxe-column field="product" title="产品" min-width="120" />
          <vxe-column field="desc" title="项目描述" min-width="200" />
          <vxe-column field="status" title="问题处理状态" min-width="100">
            <template #default="{ row }">
              <div class="flex items-center gap-[4px] text-[#165DFF]">
                <div class="w-[4px] h-[4px] rounded-full bg-[#165DFF]" />
                {{ row.status }}
              </div>
            </template>
          </vxe-column>
          <vxe-column field="date" title="创建时间" min-width="100" />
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
