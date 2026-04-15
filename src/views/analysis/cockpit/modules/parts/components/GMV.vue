<template>
  <p class="color-333333 text-[12px] leading-[18px] mb-[25px]">大单品销售贡献</p>
  <div class="w-full h-[360px]">
    <VueEcharts
      ref="echartsRef"
      v-model:options="echartsOptions"
      @series-click="handleSeriesClick"
      @resize="onResize"
      @click="handleClick"
    />
  </div>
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

const echartsOptions = computed({
  get: () => {
    return {
      tooltip: {
        trigger: "axis",
        axisPointer: {
          type: "cross",
          crossStyle: {
            color: "#999"
          }
        }
      },
      legend: {
        data: [
          "销售额",
          {
            name: "累计占比",
            icon: "roundRect",
            width: 10,
            height: 10
          }
        ],
        top: 0,
        left: "50%"
      },
      xAxis: [
        {
          type: "category",
          data: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
          axisPointer: {
            type: "shadow"
          },
          axisLine: {
            show: true,
            lineStyle: {
              color: "#ADADAD"
            }
          }
        }
      ],
      yAxis: [
        {
          type: "value",
          name: "销售额（万）",
          min: 0,
          max: 250,
          interval: 50,
          splitLine: false,
          axisLine: {
            show: true,
            lineStyle: {
              color: "#ADADAD"
            }
          }
        },
        {
          type: "value",
          name: "Temperature",
          min: 0,
          max: 25,
          interval: 5,
          show: false
        }
      ],
      series: [
        {
          name: "销售额",
          type: "bar",
          data: [162.2, 135.6, 76.7, 25.6, 23.2, 7.0, 4.9]
        },
        {
          name: "累计占比",
          type: "line",
          yAxisIndex: 1,
          symbol: "none",
          tooltip: {
            valueFormatter: function (value) {
              return value + "%";
            }
          },
          data: [2.0, 2.2, 3.3, 4.5, 6.3, 10.2, 20.3, 23.4, 23.0, 16.5, 12.0, 6.2]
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
</script>

<!-- <style lang="scss" scoped></style> -->
