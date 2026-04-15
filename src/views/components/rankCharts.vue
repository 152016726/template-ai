<template>
  <VueEcharts
    ref="echartsRef"
    :options="echartsOptions"
    :height="height"
    :width="width"
    @series-click="handleSeriesClick"
    @resize="onResize"
    @click="handleClick"
  />
</template>

<script lang="ts" setup>
import VueEcharts from "@/components/VueEcharts";
import { type EChartsOption, type EChartsCoreOption } from "echarts";
import { ref, useTemplateRef, watch } from "vue";

type Prop = {
  yAxisData?: any[];
  seriesData?: any[];
  markPoint?: any[];
  grid?: {};
  height?: number;
  width?: number;
  unit?: string;
};

const props = withDefaults(defineProps<Prop>(), {
  yAxisData: () => [],
  seriesData: () => [],
  markPoint: () => [],
  grid: () => ({
    left: "0%",
    right: "0%",
    bottom: "0%",
    containLabel: true
  }),
  unit: "万"
});

defineOptions({
  name: "RankCharts"
});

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

watch(
  () => props.yAxisData,
  () => {
    initEchartsOptions();
  }
);

watch(
  () => props.seriesData,
  () => {
    initEchartsOptions();
  }
);

const echartsOptions = ref<EChartsOption | EChartsCoreOption>({
  series: []
});

const initEchartsOptions = () => {
  echartsOptions.value = Object.assign({
    tooltip: {
      trigger: "item"
    },
    grid: props.grid,
    xAxis: {
      type: "value",
      show: false
    },
    yAxis: {
      type: "category",
      data: props.yAxisData,
      axisLine: {
        show: false
      }
    },
    series: [
      Object.assign(
        {
          name: props.unit === "万" ? "销额" : "销量",
          type: "bar",
          data: props.seriesData,
          label: {
            show: true,
            position: "insideLeft"
          },
          tooltip: {
            valueFormatter: function (value) {
              return value + ` ${props.unit}`;
            }
          }
        },
        props.markPoint && { markPoint: { data: props.markPoint } }
      )
    ]
  });
};

const handleSeriesClick = (params: any) => {
  emit("node-click", params);
};

const handleClick = (params: any) => {
  emit("click", params);
};
</script>
