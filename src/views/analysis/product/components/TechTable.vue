<template>
  <vxe-table
    :data="data"
    show-overflow
    auto-resize
    :header-cell-style="{
      background: '#F2F3F5',
      color: '#4E5969',
      fontWeight: 'normal',
      fontSize: '12px'
    }"
    :cell-style="{ fontSize: '12px', color: '#1D2129' }"
  >
    <vxe-column field="project" title="项目名称" min-width="170" align="left">
      <template #default>
        <div>
          <p class="text-[#333]">第三代核心加热技术</p>
          <p class="text-[#adadad]">DR2025-C15</p>
        </div>
      </template>
    </vxe-column>
    <vxe-column field="projectLeader" title="项目负责人" min-width="170" align="left" />
    <vxe-column field="level" title="项目等级" min-width="170" align="left" />
    <vxe-column field="status" title="项目状态" min-width="170" align="left">
      <template #default="{ row }">
        <div class="flex items-center">
          <span class="inline-flex bg-[#D43030] w-[5px] h-[5px] mr-[2px] rounded-full" />
          <span class="text-[#D43030]">{{ row.status }}</span>
        </div>
      </template>
    </vxe-column>
    <vxe-column
      v-for="col in columns"
      :key="col.prop"
      :field="col.prop"
      :title="col.label"
      min-width="100"
    >
      <template #default="{ row }">
        <div class="flex flex-col justify-center py-[2px]">
          <span
            class="text-[10px] leading-tight"
            :class="row[col.prop].status === 'success' ? 'text-[#00B42A]' : 'text-[#F53F3F]'"
          >
            目标: {{ row[col.prop].target }}
          </span>
          <span
            class="text-[10px] leading-tight"
            :class="row[col.prop].status === 'success' ? 'text-[#00B42A]' : 'text-[#F53F3F]'"
          >
            实际：{{ row[col.prop].current }}
          </span>
        </div>
      </template>
    </vxe-column>
  </vxe-table>
</template>

<script lang="ts" setup>
import { ref } from "vue";
export interface ColumnData {
  prop: string;
  label: string;
}

export interface ProgressData {
  id: string | number;
  name: string;
  [key: string]: any; // Allow month properties dynamically
}

defineProps<{
  columns: ColumnData[];
  data: ProgressData[];
}>();
</script>

<style lang="scss" scoped>
:deep() {
  --vxe-table-border-color: #f8f9fa;
  --vxe-table-header-background-color: #f2f3f5;
  --vxe-table-row-hover-background-color: #f7f8fa;

  .vxe-header--column {
    padding: 0;
    font-size: 12px;
    line-height: 20px;
  }

  .vxe-table--header-wrapper .vxe-table--header-border-line {
    border-bottom: none;
  }
}
</style>
