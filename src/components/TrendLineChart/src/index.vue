<template>
  <div class="trend-line-chart">
    <VueEcharts v-model:options="chartOptions" :height="height" :width="width" />
  </div>
</template>

<script lang="ts" setup>
import { computed, type PropType } from "vue";
import VueEcharts from "@/components/VueEcharts";
import type { EChartsOption } from "echarts";

export interface TrendDataItem {
  year: string;
  value: number;
}

const props = defineProps({
  // 图表数据
  data: {
    type: Array as PropType<TrendDataItem[]>,
    default: () => [
      { year: "2016年", value: 89.4 },
      { year: "2017年", value: 46.5 },
      { year: "2018年", value: 32.9 },
      { year: "2019年", value: 36.7 },
      { year: "2020年", value: 40.5 },
      { year: "2021年", value: 10 },
      { year: "2022年", value: 50.5 }
    ]
  },
  // 图表宽度
  width: {
    type: Number,
    default: undefined
  },
  // 图表高度
  height: {
    type: Number,
    default: 300
  },
  // 线条颜色
  lineColor: {
    type: String,
    default: "#4A90E2"
  },
  // 是否显示数据标签
  showLabel: {
    type: Boolean,
    default: true
  },
  // 是否平滑曲线
  smooth: {
    type: Boolean,
    default: true
  },
  // Y轴最大值
  yAxisMax: {
    type: Number,
    default: 100
  }
});

const chartOptions = computed<EChartsOption>(() => {
  const xAxisData = props.data.map(item => item.year);
  const seriesData = props.data.map(item => item.value);

  return {
    grid: {
      left: "3%",
      right: "4%",
      bottom: "3%",
      top: "15%",
      containLabel: true
    },
    xAxis: {
      type: "category",
      data: xAxisData,
      axisLine: {
        show: true,
        lineStyle: {
          color: "#666"
        }
      },
      splitLine: {
        show: true,
        lineStyle: {
          color: "#F0F0F0",
          type: "dashed"
        }
      },
      axisLabel: {
        color: "#666",
        fontSize: 12
      },
      axisTick: {
        show: true
      }
    },
    yAxis: {
      type: "value",
      max: props.yAxisMax,
      splitLine: {
        show: true,
        lineStyle: {
          color: "#F0F0F0",
          type: "dashed"
        }
      },
      axisLabel: {
        color: "#666",
        fontSize: 12
      },
      axisLine: {
        show: true,
        lineStyle: {
          color: "#666"
        }
      },
      axisTick: {
        show: true
      }
    },
    series: [
      {
        type: "line",
        data: seriesData,
        smooth: props.smooth,
        symbol: "circle",
        symbolSize: 8,
        itemStyle: {
          color: props.lineColor,
          borderWidth: 2,
          borderColor: "#fff"
        },
        lineStyle: {
          color: props.lineColor,
          width: 3
        },
        label: {
          show: props.showLabel,
          position: "top",
          color: "#333",
          fontSize: 12,
          fontWeight: "bold",
          formatter: "{c}"
        },
        emphasis: {
          itemStyle: {
            color: props.lineColor,
            borderColor: "#fff",
            borderWidth: 3,
            shadowBlur: 10,
            shadowColor: "rgba(74, 144, 226, 0.5)"
          }
        }
      }
    ],
    tooltip: {
      trigger: "axis",
      backgroundColor: "rgba(255, 255, 255, 0.95)",
      borderColor: "#E0E0E0",
      borderWidth: 1,
      textStyle: {
        color: "#333"
      },
      formatter: (params: any) => {
        const param = params[0];
        return `${param.name}<br/><span style="display:inline-block;margin-right:5px;border-radius:50%;width:10px;height:10px;background-color:${props.lineColor};"></span>数值: ${param.value}`;
      }
    }
  };
});
</script>

<style scoped lang="scss">
.trend-line-chart {
  width: 100%;
  height: 100%;
}
</style>
