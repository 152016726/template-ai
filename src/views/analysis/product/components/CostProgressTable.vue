<script setup lang="ts">
defineOptions({ name: "CostProgressTable" });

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

<template>
  <div class="cost-progress-table flex-1 overflow-hidden">
    <div class="text-[12px] font-bold text-[#1D2129] mb-[10px]">项目组降本进度</div>

    <vxe-table
      :data="data"
      show-overflow
      auto-resize
      :header-cell-style="{
        background: '#F2F3F5',
        color: '#4E5969',
        fontWeight: 'normal',
        fontSize: '12px',
        textAlign: 'center'
      }"
      :cell-style="{ fontSize: '12px', color: '#1D2129', textAlign: 'center' }"
    >
      <vxe-column field="name" title="项目组" min-width="170" align="left">
        <template #header>
          <div class="text-left">项目组</div>
        </template>
        <template #default="{ row }">
          <div class="text-left">{{ row.name }}</div>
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
          <div v-if="row[col.prop]" class="flex flex-col items-center justify-center py-[2px]">
            <span class="leading-tight mb-[4px]">{{ row[col.prop].current }}</span>
            <span
              class="text-[10px] leading-tight"
              :class="row[col.prop].status === 'success' ? 'text-[#00B42A]' : 'text-[#F53F3F]'"
            >
              目标: {{ row[col.prop].target }}
            </span>
          </div>
        </template>
      </vxe-column>
    </vxe-table>
  </div>
</template>

<style lang="scss" scoped>
:deep(.vxe-table) {
  --vxe-table-border-color: #f8f9fa;
  --vxe-table-header-background-color: #f2f3f5;
  --vxe-table-row-hover-background-color: #f7f8fa;
  --vxe-table-column-padding-default: 6px 6px;
  --vxe-table-row-line-height: 20px;

  .vxe-table--header-wrapper .vxe-table--header-border-line {
    border-bottom: none;
  }
}
</style>
