<template>
  <div class="flex items-end">
    <div class="w-[198px] h-[168px] mr-[40px]">
      <VueEcharts
        ref="echartsRef"
        v-model:options="echartsOptions"
        @series-click="handleSeriesClick"
        @resize="onResize"
        @click="handleClick"
      />
    </div>
    <div class="min-w-[1100px] flex-1 circle-table">
      <vxe-table
        :data="tableData"
        border="inner"
        style="width: 100%"
        header-row-class-name="circle-table-header"
      >
        <vxe-table-column field="rank_num" title="" min-width="90">
          <template #default="{ row }">
            <div class="flex items-center">
              <div class="w-[9px] h-[9px] mr-[10px]" :style="{ backgroundColor: row.color }" />
              <span class="text-[12px]">{{ row.rank_num }}</span>
            </div>
          </template>
        </vxe-table-column>
        <vxe-table-column field="sale_amt" title="销售额" align="right" min-width="80">
          <template #default="{ row }">
            <span class="color-333333 text-[12px] h-[16px]">
              {{ formatColumnNum(row.sale_amt) }}
            </span>
          </template>
        </vxe-table-column>
        <vxe-table-column title="同比" align="right" min-width="80">
          <template #default="{ row }">
            <span
              class="flex items-center justify-end text-[12px]"
              :class="[row.sale_share_diff > 0 ? 'color-06C913' : 'color-d9001b']"
            >
              <span>{{ new Intl.NumberFormat().format(mul(row.sale_share_diff, 100)) }}%</span>
              <i
                class="text-[12px] ml-[2px]"
                :class="[row.sale_share_diff > 0 ? 'i-svg:data-up' : 'i-svg:data-down']"
              />
            </span>
          </template>
        </vxe-table-column>
        <vxe-table-column title="利润" align="right" min-width="80">
          <template #default="{ row }">
            <span
              class="flex items-center justify-end text-[12px]"
              :class="[row.sale_share_diff > 0 ? 'color-06C913' : 'color-d9001b']"
            >
              <span>{{ formatColumnNum(row.sale_amt) }}</span>
              <span>{{ new Intl.NumberFormat().format(mul(row.sale_share_diff, 100)) }}%</span>
            </span>
          </template>
        </vxe-table-column>
        <vxe-table-column title="同比" align="right" min-width="80">
          <template #default="{ row }">
            <span
              class="flex items-center justify-end text-[12px]"
              :class="[row.sale_share_diff > 0 ? 'color-06C913' : 'color-d9001b']"
            >
              <span>{{ formatColumnNum(row.sale_amt) }}</span>
              <span>{{ new Intl.NumberFormat().format(mul(row.sale_share_diff, 100)) }}%</span>
            </span>
          </template>
        </vxe-table-column>
        <vxe-table-column title="目标" align="right" min-width="80">
          <template #default="{ row }">
            <span
              class="flex items-center justify-end text-[12px]"
              :class="[row.sale_share_diff > 0 ? 'color-06C913' : 'color-d9001b']"
            >
              <span>{{ formatColumnNum(row.sale_amt) }}</span>
              <span>{{ new Intl.NumberFormat().format(mul(row.sale_share_diff, 100)) }}%</span>
            </span>
          </template>
        </vxe-table-column>
        <vxe-table-column title="毛利润" align="right" min-width="80">
          <template #default="{ row }">
            <span
              class="flex items-center justify-end text-[12px]"
              :class="[row.sale_share_diff > 0 ? 'color-06C913' : 'color-d9001b']"
            >
              <span>{{ formatColumnNum(row.sale_amt) }}</span>
              <span>{{ new Intl.NumberFormat().format(mul(row.sale_share_diff, 100)) }}%</span>
            </span>
          </template>
        </vxe-table-column>
        <vxe-table-column title="同比" align="right" min-width="80">
          <template #default="{ row }">
            <span
              class="flex items-center justify-end text-[12px]"
              :class="[row.sale_share_diff > 0 ? 'color-06C913' : 'color-d9001b']"
            >
              <span>{{ formatColumnNum(row.sale_amt) }}</span>
              <span>{{ new Intl.NumberFormat().format(mul(row.sale_share_diff, 100)) }}%</span>
            </span>
          </template>
        </vxe-table-column>
        <vxe-table-column title="目标" align="right" min-width="80">
          <template #default="{ row }">
            <span
              class="flex items-center justify-end text-[12px]"
              :class="[row.sale_share_diff > 0 ? 'color-06C913' : 'color-d9001b']"
            >
              <span>{{ formatColumnNum(row.sale_amt) }}</span>
              <span>{{ new Intl.NumberFormat().format(mul(row.sale_share_diff, 100)) }}%</span>
            </span>
          </template>
        </vxe-table-column>
        <vxe-table-column title="现金流" align="right" min-width="80">
          <template #default="{ row }">
            <span
              class="flex items-center justify-end text-[12px]"
              :class="[row.sale_share_diff > 0 ? 'color-06C913' : 'color-d9001b']"
            >
              <span>{{ formatColumnNum(row.sale_amt) }}</span>
              <span>{{ new Intl.NumberFormat().format(mul(row.sale_share_diff, 100)) }}%</span>
            </span>
          </template>
        </vxe-table-column>
        <vxe-table-column title="同比" align="right" min-width="80">
          <template #default="{ row }">
            <span
              class="flex items-center justify-end text-[12px]"
              :class="[row.sale_share_diff > 0 ? 'color-06C913' : 'color-d9001b']"
            >
              <span>{{ formatColumnNum(row.sale_amt) }}</span>
              <span>{{ new Intl.NumberFormat().format(mul(row.sale_share_diff, 100)) }}%</span>
            </span>
          </template>
        </vxe-table-column>
        <vxe-table-column title="目标" align="right" min-width="80">
          <template #default="{ row }">
            <span
              class="flex items-center justify-end text-[12px]"
              :class="[row.sale_share_diff > 0 ? 'color-06C913' : 'color-d9001b']"
            >
              <span>{{ formatColumnNum(row.sale_amt) }}</span>
              <span>{{ new Intl.NumberFormat().format(mul(row.sale_share_diff, 100)) }}%</span>
            </span>
          </template>
        </vxe-table-column>
        <vxe-table-column title="费用" align="right" min-width="80">
          <template #default="{ row }">
            <span
              class="flex items-center justify-end text-[12px]"
              :class="[row.sale_share_diff > 0 ? 'color-06C913' : 'color-d9001b']"
            >
              <span>{{ formatColumnNum(row.sale_amt) }}</span>
              <span>{{ new Intl.NumberFormat().format(mul(row.sale_share_diff, 100)) }}%</span>
            </span>
          </template>
        </vxe-table-column>
        <vxe-table-column title="同比" align="right" min-width="80">
          <template #default="{ row }">
            <span
              class="flex items-center justify-end text-[12px]"
              :class="[row.sale_share_diff > 0 ? 'color-06C913' : 'color-d9001b']"
            >
              <span>{{ formatColumnNum(row.sale_amt) }}</span>
              <span>{{ new Intl.NumberFormat().format(mul(row.sale_share_diff, 100)) }}%</span>
            </span>
          </template>
        </vxe-table-column>
        <vxe-table-column title="目标" align="right" min-width="80">
          <template #default="{ row }">
            <span
              class="flex items-center justify-end text-[12px]"
              :class="[row.sale_share_diff > 0 ? 'color-06C913' : 'color-d9001b']"
            >
              <span>{{ formatColumnNum(row.sale_amt) }}</span>
              <span>{{ new Intl.NumberFormat().format(mul(row.sale_share_diff, 100)) }}%</span>
            </span>
          </template>
        </vxe-table-column>
      </vxe-table>
    </div>
  </div>
</template>
<script lang="ts" setup>
import VueEcharts from "@/components/VueEcharts";
import { type EChartsOption, type EChartsCoreOption } from "echarts";
import { ref, useTemplateRef, computed } from "vue";
import { mul, formatColumnNum } from "@/utils/caculate";

type Props = {
  dataList?: any;
};

const props = defineProps<Props>();

type Emits = {
  (e: "node-click", params: any): void;
  (e: "click", params: any): void;
};

const emit = defineEmits<Emits>();

const echartsRef = useTemplateRef("echartsRef");

const echartsHeight = ref(0);
const onResize = function () {
  echartsHeight.value = echartsRef.value?.getHeight() ?? 0;
};

const radius = [68, 80];

const echartsOptions = computed({
  get: () => {
    return {
      tooltip: {
        trigger: "item"
      },
      legend: {
        show: false
      },
      grid: {
        left: 0,
        top: 0
      },
      color: ["#449AFF", "#72DEB3", "#7585A2", "#F7C739", "#F39F6F"],
      series: [
        {
          type: "pie",
          radius: radius,
          avoidLabelOverlap: false,
          emphasis: {
            show: true
          },
          label: { show: false },
          labelLine: {
            show: false
          },
          data: props.dataList.map((item: any, index: number) => {
            return Object.assign({
              value: item.sale_share,
              name: item.brand,
              tooltip: {
                formatter: getTargetText
              }
            });
          })
        }
      ]
    };
  },
  set: (val: EChartsOption | EChartsCoreOption) => {
    return val;
  }
});

const handleSeriesClick = (params: any) => {
  emit("node-click", params);
};

const handleClick = (params: any) => {
  emit("click", params);
};

const getTargetText = params => {
  return `<div>
      <div>${params.name}市占</div>
      <div>${mul(params.value || 1, 100)}%</div>
  </div>`;
};

const tableData = ref([
  { rank_num: "线上渠道", color: "#449AFF", sale_amt: 30000.25, sale_share_diff: 0.65 },
  { rank_num: "线下渠道", color: "#72DEB3", sale_amt: 30000.25, sale_share_diff: 0.65 },
  { rank_num: "商业渠道", color: "#7585A2", sale_amt: 30000.25, sale_share_diff: 0.65 },
  { rank_num: "海外", color: "#F7C739", sale_amt: 30000.25, sale_share_diff: 0.65 },
  { rank_num: "其他", color: "#F39F6F", sale_amt: 30000.25, sale_share_diff: 0.65 }
]);
</script>

<style lang="scss" scoped>
.circle-table {
  :deep(*) {
    --vxe-table-column-padding-default: 8px 0;
    --vxe-table-cell-padding-left: 0;

    .circle-table-header {
      background-color: #fff;
    }

    .vxe-header--column {
      background: none;

      .vxe-cell--title {
        font-size: 12px;
      }
    }

    .vxe-table--header-border-line {
      border: none;
    }
  }
}
</style>
