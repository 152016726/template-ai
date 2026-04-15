<template>
  <VueEcharts
    ref="echartsRef"
    :options="echartsOptions"
    @series-click="handleSeriesClick"
    @resize="onResize"
    @click="handleClick"
  />
</template>

<script lang="ts" setup>
import VueEcharts from "@/components/VueEcharts";
import { type EChartsOption, type EChartsCoreOption } from "echarts";
import { nextTick, ref, useTemplateRef, watch } from "vue";

type Prop = {
  xAxisData?: any[];
  yAxisData?: any[];
  seriesData?: any[];
  color?: any[];
  legendData?: any;
  yMax?: number;
  yInterval?: number;
};

const props = withDefaults(defineProps<Prop>(), {
  xAxisData: () => [
    "1月",
    "2月",
    "3月",
    "4月",
    "5月",
    "6月",
    "7月",
    "8月",
    "9月",
    "10月",
    "11月",
    "12月"
  ],
  color: () => [],
  yAxisData: () => [],
  seriesData: () => [],
  legendData: () => ({}),
  yMax: 1500,
  yInterval: 500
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

const echartsOptions = ref<EChartsOption | EChartsCoreOption>({
  series: []
});

watch(
  () => props.seriesData,
  () => {
    initEchartsOptions();
  },
  { deep: true }
);

const initEchartsOptions = () => {
  echartsOptions.value = Object.assign(
    {
      tooltip: {
        trigger: "axis"
      },
      grid: {
        left: "0%",
        right: "0%",
        bottom: "0%",
        containLabel: true
      },
      xAxis: {
        type: "category",
        data: props.xAxisData,
        axisLine: { show: true, lineStyle: { color: "#ADADAD" } },
        axisLabel: {
          color: "#ADADAD"
        },
        onZero: false
      },
      yAxis: {
        type: "value",
        min: 0,
        max: props.yMax,
        interval: props.yInterval,
        axisLine: { show: true, lineStyle: { color: "#ADADAD" } },
        axisLabel: {
          formatter: "{value}"
        },
        splitLine: { show: false }
      }
    },
    (props.yAxisData && props.yAxisData.length > 0 && { yAxis: props.yAxisData }) || {},
    (props.legendData && { legend: props.legendData }) || {},
    (props.seriesData && { series: props.seriesData }) || [],
    (props.color?.length > 0 && { color: props.color }) || {}
  );
};

const handleSeriesClick = (params: any) => {
  emit("node-click", params);
};

const handleClick = (params: any) => {
  emit("click", params);
};
</script>
