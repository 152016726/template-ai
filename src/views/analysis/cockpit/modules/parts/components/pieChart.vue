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
  color: "#449AFF"
};
const labelBottom = {
  color: "#72DEB3"
};

const labelMiddle = {
  color: "#F39F6F"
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
              name: "战略",
              value: 0.7,
              itemStyle: labelTop
              // tooltip: {
              //   formatter: (params: any) => {
              //     return getTargetText(params, true);
              //   }
              // }
            },
            {
              name: props.title,
              value: 0.1,
              itemStyle: labelBottom
              // tooltip: {
              //   formatter: getTargetText
              // }
            },
            {
              name: "差距",
              value: 0.1,
              itemStyle: labelMiddle
              // tooltip: {
              //   formatter: (params: any) => {
              //     return getTargetText(params, true);
              //   }
              // }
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

// const getTargetText = (params: any, isTarget = false) => {
//   return `<div style="display: flex;">
//     <div>
//       <div>${params.name}：</div>
//     </div>
//     <div>
//       <div>${mul(isTarget, 100)}%</div>
//       <div>${props.target_value}万</div>
//     </div>
//   </div>`;
// };

const handleSeriesClick = (params: any) => {
  emit("node-click", params);
};

const handleClick = (params: any) => {
  emit("click", params);
};
</script>

<!-- <style lang="scss" scoped></style> -->
