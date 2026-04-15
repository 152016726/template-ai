<script setup lang="ts">
import { Icon } from "@iconify/vue";

defineOptions({ name: "QualityMetricTable" });

export interface QualityColumn {
  prop: string;
  label: string;
}

export interface QualityRow {
  id: string | number;
  center: string; // 中心
  total?: { current: string; target?: string; status?: "success" | "danger" }; // 全年累计
  [key: string]: any;
}

defineProps<{
  columns: QualityColumn[];
  data: QualityRow[];
}>();
</script>

<template>
  <div class="quality-metric-table">
    <vxe-table
      :data="data"
      show-overflow
      auto-resize
      :header-cell-style="{
        color: '#86909C',
        fontWeight: 'normal',
        fontSize: '12px',
        background: '#F2F3F5'
      }"
      :cell-style="{
        fontSize: '12px',
        color: '#1D2129'
      }"
      :row-config="{ isHover: true }"
    >
      <!-- 中心 -->
      <vxe-column field="center" title="中心" min-width="120" />

      <!-- 全年累计 -->
      <vxe-column field="total" title="全年累计" width="110" align="center">
        <template #default="{ row }">
          <div v-if="row.total" class="flex flex-col items-center justify-center py-[2px]">
            <span class="text-[12px] leading-tight mb-[2px]">{{ row.total.current }}</span>
            <span
              v-if="row.total.target"
              class="text-[10px] leading-tight"
              :class="row.total.status === 'success' ? 'text-[#00B42A]' : 'text-[#F53F3F]'"
            >
              目标: {{ row.total.target }}
            </span>
          </div>
        </template>
      </vxe-column>

      <!-- Dynamic Month Columns -->
      <vxe-column
        v-for="col in columns"
        :key="col.prop"
        :field="col.prop"
        :title="col.label"
        min-width="90"
        align="center"
      >
        <template #default="{ row }">
          <div v-if="row[col.prop]" class="flex flex-col items-center justify-center py-[2px]">
            <span class="text-[12px] leading-tight mb-[2px]">{{ row[col.prop].current }}</span>
            <span
              v-if="row[col.prop].target"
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
  --vxe-table-border-color: #f2f3f5;
  --vxe-table-row-hover-background-color: #f7f8fa;
  --vxe-table-column-padding-default: 6px 6px;
  --vxe-table-row-line-height: 20px;
}
</style>
