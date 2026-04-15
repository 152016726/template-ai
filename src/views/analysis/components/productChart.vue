<template>
  <div class="flex items-center">
    <div class="w-[198px] h-[168px] mr-[20px]">
      <VueEcharts
        ref="echartsRef"
        v-model:options="echartsOptions"
        @series-click="handleSeriesClick"
        @resize="onResize"
        @click="handleClick"
      />
    </div>
    <div class="min-w-[334px] flex-1 circle-table">
      <vxe-table
        :data="tableData"
        border="inner"
        style="width: 100%"
        header-row-class-name="circle-table-header"
      >
        <vxe-table-column field="rank_num" title="" min-width="60">
          <template #default="{ row }">
            <div class="flex items-center">
              <div class="w-[9px] h-[9px] mr-[10px]" :style="{ backgroundColor: row.color }" />
              <span class="text-[12px]">{{ row.brand }}</span>
            </div>
          </template>
        </vxe-table-column>
        <vxe-table-column field="sale_amt" title="销售额" align="right" min-width="72">
          <template #default="{ row }">
            <span class="color-333333 text-[12px] h-[16px]">
              {{ formatColumnNum(row.sale_amt) }}
            </span>
          </template>
        </vxe-table-column>
        <vxe-table-column title="同比" align="right" min-width="60">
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
        <vxe-table-column title="目标" align="right" min-width="100">
          <template #default="{ row }">
            <span
              class="flex items-center justify-end text-[12px]"
              :class="[row.sale_share_diff > 0 ? 'color-06C913' : 'color-d9001b']"
            >
              <span>{{ formatColumnNum(row.sale_amt) }}</span>
              <span>({{ new Intl.NumberFormat().format(mul(row.sale_share_diff, 100)) }}%)</span>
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
import { useVModel } from "@vueuse/core";

type Props = {
  dataList?: any;
  list?: any[];
};

const props = withDefaults(defineProps<Props>(), {
  list: () => [
    { brand: "燃热", color: "#449AFF", sale_amt: 3000.25, sale_share_diff: 0.65 },
    { brand: "壁挂炉", color: "#72DEB3", sale_amt: 3000.25, sale_share_diff: 0.65 },
    { brand: "电热", color: "#7585A2", sale_amt: 3000.25, sale_share_diff: 0.65 },
    { brand: "燃气灶", color: "#F7C739", sale_amt: 3000.25, sale_share_diff: 0.65 },
    { brand: "油烟机", color: "#F39F6F", sale_amt: 3000.25, sale_share_diff: 0.65 }
  ]
});

type Emits = {
  (e: "node-click", params: any): void;
  (e: "click", params: any): void;
  (e: "update:list", value: any): void;
};

const emit = defineEmits<Emits>();
const tableData = useVModel(props, "list", emit);

const echartsRef = useTemplateRef("echartsRef");

const echartsHeight = ref(0);
const onResize = function () {
  echartsHeight.value = echartsRef.value?.getHeight() ?? 0;
};

const radius = [65, 74];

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
          center: ["40%", "50%"], // 将饼图定位到左侧,第一个参数控制水平位置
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
      padding-top: 0;
      line-height: 12px;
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
