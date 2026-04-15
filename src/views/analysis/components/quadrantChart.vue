<!-- 象限图 -->
<template>
  <div class="w-[500px] h-[400px]">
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

type Props = {
  title?: string;
  rate?: number;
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
      xAxis: {
        min: 0,
        max: 100,
        splitLine: {
          show: false
        },
        axisLine: {
          symbol: ["none", "arrow"],
          symbolOffset: [0, 10]
        }
      },
      yAxis: {
        min: 0,
        max: 100,
        splitLine: {
          show: false
        },
        axisLine: {
          symbol: ["none", "arrow"],
          symbolOffset: [0, 10]
        }
      },
      series: [
        {
          type: "scatter",
          data: [],
          markArea: {
            silent: true,
            data: [
              [
                {
                  name: "阴",
                  xAxis: 50, // x 轴开始位置
                  yAxis: 100, // y 轴结束位置(直接取最大值)
                  itemStyle: {
                    color: "rgba(0, 255, 0, .1)"
                  },
                  label: {
                    position: ["50%", "50%"],
                    offset: [-20, -20],
                    formatter: ["{a|" + 75 + "}", "{b|人效优秀}", "{b|坪效优秀}"].join("\n"),
                    rich: {
                      a: {
                        fontSize: 24,
                        fontWeight: "bold",
                        padding: [0, 0, 10, 0],
                        align: "center"
                      },
                      b: {
                        color: "#333",
                        fontSize: 14,
                        lineHeight: 22
                      }
                    }
                  }
                },
                {
                  yAxis: 50 // y轴开始位置
                }
              ],
              // 第二象限
              [
                {
                  name: "晴",
                  yAxis: 100, // y 轴结束位置(直接取最大值)
                  itemStyle: {
                    color: "rgba(255, 0, 255, .1)"
                  }
                },
                {
                  xAxis: 50, // x 轴结束位置
                  yAxis: 50 // y轴开始位置
                }
              ],
              // 第三象限
              [
                {
                  name: "风",
                  yAxis: 50, // y 轴结束位置
                  itemStyle: {
                    color: "rgba(0, 255, 255, .1)"
                  }
                },
                {
                  xAxis: 50, // x 轴结束位置
                  yAxis: 0 // y轴开始位置
                }
              ],
              // 第四象限
              [
                {
                  name: "雨",
                  xAxis: 50, // x 轴开始位置
                  yAxis: 50, // y 轴结束位置
                  itemStyle: {
                    color: "rgba(255, 0, 0, .1)"
                  }
                },
                {
                  yAxis: 0 // y轴开始位置
                }
              ]
            ]
          }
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
