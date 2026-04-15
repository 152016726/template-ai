<template>
  <VueEcharts
    ref="echartsRef"
    v-model:options="echartsOptions"
    @series-click="handleSeriesClick"
    @resize="onResize"
    @click="handleClick"
  />
</template>
<script lang="ts" setup>
import VueEcharts from "@/components/VueEcharts";
import { type EChartsOption, type EChartsCoreOption } from "echarts";
import { ref, useTemplateRef, computed } from "vue";
import { sub, mul } from "@/utils/caculate";

type Props = {
  title?: string;
  rate?: number;
  actual_value?: number;
  target_value?: number;
  isPercent?: boolean;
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

const labelTop = {
  color: "#477BFF"
};
const labelBottom = {
  color: "#ADADAD"
};

const radius = [60, 70];

const echartsOptions = computed({
  get: () => {
    return {
      tooltip: {
        trigger: "item"
      },
      title: {
        text: props.title,
        subtext: mul(props.rate, 100) + "%",
        textAlign: "center",
        left: "48%",
        top: "38%",
        textStyle: {
          color: "#333",
          fontSize: 12
        },
        subtextStyle: {
          color: "#333",
          fontSize: 24,
          fontWeight: 700
        }
      },
      series: [
        {
          type: "pie",
          radius: radius,
          avoidLabelOverlap: false,
          emphasis: {
            disabled: true
          },
          label: {
            show: false,
            position: "center"
          },
          labelLine: {
            show: false
          },
          data: [
            {
              name: props.title,
              value: props.isPercent ? props.rate : props.actual_value,
              itemStyle: labelTop,
              tooltip: {
                formatter: getTargetText
              }
            },
            {
              name: "差距",
              value: props.isPercent
                ? sub(1, props.rate)
                : sub(props.target_value, props.actual_value),
              itemStyle: labelBottom,
              tooltip: {
                formatter: (params: any) => {
                  return getTargetText(params, true);
                }
              }
            }
          ]
        }
      ]
    };
  },
  set: (val: EChartsOption | EChartsCoreOption) => {
    return val;
  }
});

const getTargetText = (params: any, isTarget = false) => {
  return `<div style="display: flex;">
    <div>
      <div>${params.name}：</div> 
      <div>目标：</div> 
    </div>
    <div>
      <div>${props.isPercent ? mul(isTarget ? props.rate : sub(1, props.rate), 100) : params.value}${props.isPercent ? "%" : "万"}</div> 
      <div>${props.target_value}万</div> 
    </div>
  </div>`;
};

const handleSeriesClick = (params: any) => {
  emit("node-click", params);
};

const handleClick = (params: any) => {
  emit("click", params);
};
</script>

<!-- <style lang="scss" scoped></style> -->
