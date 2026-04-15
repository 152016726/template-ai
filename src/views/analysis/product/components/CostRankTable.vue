<script setup lang="ts">
import { Icon } from "@iconify/vue";

defineOptions({ name: "CostRankTable" });

export interface RankItem {
  id: string | number;
  name: string;
  cost: string | number;
  percent: string | number;
}

defineProps<{
  data: RankItem[];
}>();
</script>

<template>
  <div class="cost-rank-table">
    <vxe-table
      :data="data"
      show-overflow
      auto-resize
      :header-cell-style="{
        color: '#86909C',
        fontWeight: 'normal',
        fontSize: '12px',
        background: 'transparent'
      }"
      :cell-style="{
        fontSize: '12px',
        color: '#1D2129',
        borderBottom: '1px solid #F2F3F5',
        cursor: 'pointer'
      }"
      :row-config="{ isHover: true }"
      class="custom-rank-table"
    >
      <vxe-column type="seq" title="排名" width="55" align="center">
        <template #default="{ rowIndex }">
          <div
            v-if="rowIndex === 0"
            class="relative flex items-center justify-center w-[22px] h-[22px] mx-auto"
          >
            <Icon icon="ri:medal-fill" class="text-yellow-400 text-[26px]" />
            <span class="absolute text-[10px] text-white font-bold leading-none mt-[-2px]">1</span>
          </div>
          <div
            v-else-if="rowIndex === 1"
            class="relative flex items-center justify-center w-[22px] h-[22px] mx-auto"
          >
            <Icon icon="ri:medal-fill" class="text-gray-300 text-[26px]" />
            <span class="absolute text-[10px] text-white font-bold leading-none mt-[-2px]">2</span>
          </div>
          <div
            v-else-if="rowIndex === 2"
            class="relative flex items-center justify-center w-[22px] h-[22px] mx-auto"
          >
            <Icon icon="ri:medal-fill" class="text-orange-400 text-[26px]" />
            <span class="absolute text-[10px] text-white font-bold leading-none mt-[-2px]">3</span>
          </div>
          <div
            v-else
            class="w-[20px] h-[20px] rounded-full bg-[#F2F3F5] text-[#86909C] flex items-center justify-center text-[12px] mx-auto"
          >
            {{ rowIndex + 1 }}
          </div>
        </template>
      </vxe-column>
      <vxe-column field="name" title="项目组" min-width="120">
        <template #default="{ row }">
          <div class="truncate" :title="row.name">{{ row.name }}</div>
        </template>
      </vxe-column>
      <vxe-column field="cost" title="年度累计降本" width="100" align="right" />
      <vxe-column field="percent" title="达成" width="60" align="right" />
    </vxe-table>
  </div>
</template>

<style lang="scss" scoped>
:deep(.vxe-table) {
  --vxe-table-border-color: transparent !important;
  --vxe-table-row-hover-background-color: #f9f9f9;
  --vxe-table-column-padding-default: 6px 0px;
  --vxe-table-row-line-height: 20px;

  .vxe-table--header-wrapper {
    background-color: transparent !important;
  }
}
</style>
