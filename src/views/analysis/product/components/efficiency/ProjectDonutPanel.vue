<script setup lang="ts">
import { computed } from "vue";
import VueEcharts from "@/components/VueEcharts";
import type { EChartsOption } from "echarts";

defineOptions({ name: "ProjectDonutPanel" });

// ── 数据接口 ──────────────────────────────────────────
export interface CategoryItem {
  name: string;
  total: number;
  done: number;
  cycle: string; // 开发周期，如 "4m"
  color: string;
}

interface Props {
  totalCount?: number;
  categories?: CategoryItem[];
}

const props = withDefaults(defineProps<Props>(), {
  totalCount: 300,
  categories: () => [
    { name: "燃热", total: 100, done: 60, cycle: "4m", color: "#449AFF" },
    { name: "壁挂炉", total: 50, done: 30, cycle: "4m", color: "#72DEB3" },
    { name: "电热", total: 70, done: 40, cycle: "4m", color: "#7585A2" },
    { name: "燃气灶", total: 30, done: 20, cycle: "4m", color: "#F7C739" },
    { name: "油烟机", total: 50, done: 10, cycle: "4m", color: "#F39F6F" }
  ]
});

// ── ECharts 配置（甜甜圈图）─────────────────────────
const chartOptions = computed<EChartsOption>(() => ({
  tooltip: { trigger: "item", formatter: "{b}: {c}" },
  legend: { show: false },
  color: props.categories.map(c => c.color),
  graphic: [
    {
      type: "group",
      left: "center",
      top: "center",
      children: [
        {
          type: "text",
          style: {
            text: "项目数量",
            fill: "#86909C",
            font: "12px sans-serif",
            textAlign: "center"
          },
          left: "center",
          top: -16
        },
        {
          type: "text",
          style: {
            text: String(props.totalCount),
            fill: "#1D2129",
            font: "bold 22px sans-serif",
            textAlign: "center"
          },
          left: "center",
          top: 8
        }
      ]
    }
  ],
  series: [
    {
      type: "pie",
      radius: ["60%", "75%"],
      avoidLabelOverlap: false,
      label: { show: false },
      labelLine: { show: false },
      data: props.categories.map(c => ({ value: c.total, name: c.name }))
    }
  ]
}));
</script>

<template>
  <div class="project-donut-panel flex items-center gap-[24px]">
    <!-- 甜甜圈图 -->
    <div class="donut-wrap w-[140px] h-[140px]">
      <VueEcharts v-model:options="chartOptions" />
    </div>

    <!-- 品类明细表 -->
    <div class="flex-1 min-w-0">
      <vxe-table
        class="project-table"
        :data="categories"
        show-overflow
        border="inner"
        :header-cell-style="{
          fontWeight: 'normal',
          fontSize: '12px'
        }"
      >
        <!-- 品类（带色块） -->
        <vxe-column field="name" title="" min-width="70">
          <template #default="{ row }">
            <div class="flex items-center gap-[6px]">
              <div
                class="w-[9px] h-[9px] flex-shrink-0 rounded-sm"
                :style="{ background: row.color }"
              />
              <span class="text-[12px]">{{ row.name }}</span>
            </div>
          </template>
        </vxe-column>
        <vxe-column field="total" title="项目数" min-width="108" align="right" />
        <vxe-column field="done" title="完成数" min-width="108" align="right" />
        <vxe-column field="cycle" title="开发周期" min-width="108" align="right" />
      </vxe-table>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.project-donut-panel {
  .donut-wrap {
    position: relative;
  }
}

.project-table {
  :deep() {
    --vxe-table-column-padding-default: 6px 6px;
    --vxe-table-row-line-height: 20px;
    --vxe-table-header-background-color: #fff;
    --vxe-table-row-height-default: 28px;

    .vxe-table--header-wrapper .vxe-table--header-border-line {
      border-bottom: none;
    }

    .vxe-table--border-line {
      border: none !important;
    }

    .vxe-header--column {
      background-image: none;
    }

    .vxe-table--body {
      .vxe-body--row:last-child {
        .vxe-body--column {
          background-image: none;
        }
      }
    }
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
