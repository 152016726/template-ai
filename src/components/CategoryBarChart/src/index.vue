<template>
  <div class="category-bar-chart">
    <VueEcharts v-model:options="chartOptions" :height="height" :width="width" />
  </div>
</template>

<script lang="ts" setup>
import { computed, type PropType } from "vue";
import VueEcharts from "@/components/VueEcharts";
import type { EChartsOption } from "echarts";

export interface CategoryDataItem {
  name: string;
  value: number;
}

const props = defineProps({
  // 图表数据
  data: {
    type: Array as PropType<CategoryDataItem[]>,
    default: () => [
      { name: "燃热", value: 66.78 },
      { name: "电热", value: 18.16 },
      { name: "厨卫", value: 13.58 },
      { name: "净水器", value: 0.62 },
      { name: "抽油烟机", value: 1.53 }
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
  // 柱子颜色
  barColor: {
    type: String,
    default: "#2171FF"
  },
  // 背景柱子颜色
  backgroundBarColor: {
    type: String,
    default: "#E8E8E8"
  },
  // 是否显示数据标签
  showLabel: {
    type: Boolean,
    default: true
  },
  // Y轴最大值
  yAxisMax: {
    type: Number,
    default: 80
  },
  // 柱子宽度
  barWidth: {
    type: Number,
    default: 25
  }
});

const chartOptions = computed<EChartsOption>(() => {
  const categories = props.data.map(item => item.name);
  const values = props.data.map(item => item.value);
  const maxValue = props.yAxisMax;

  return {
    grid: {
      left: "3%",
      right: "4%",
      bottom: "10%",
      top: "10%",
      containLabel: true
    },
    xAxis: {
      type: "category",
      data: categories,
      axisLine: {
        lineStyle: {
          color: "#E0E0E0"
        }
      },
      axisLabel: {
        color: "#333",
        fontSize: 12
      },
      axisTick: {
        show: false
      }
    },
    yAxis: {
      type: "value",
      max: maxValue,
      splitLine: {
        show: false
      },
      axisLabel: {
        show: true
      },
      axisLine: {
        show: false
      },
      axisTick: {
        show: false
      }
    },
    series: [
      // 背景柱子
      {
        type: "bar",
        data: values.map(() => maxValue),
        barWidth: props.barWidth,
        itemStyle: {
          color: props.backgroundBarColor,
          borderRadius: [8, 8, 8, 8]
        },
        silent: true,
        z: 1,
        animation: false
      },
      // 前景柱子
      {
        type: "bar",
        data: values,
        barWidth: props.barWidth,
        barGap: "-100%",
        itemStyle: {
          color: props.barColor,
          borderRadius: [8, 8, 8, 8]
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
            color: props.barColor,
            shadowBlur: 10,
            shadowColor: "rgba(33, 113, 255, 0.3)"
          }
        },
        z: 2
      }
    ],
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "none"
      },
      backgroundColor: "rgba(255, 255, 255, 0.95)",
      borderColor: "#E0E0E0",
      borderWidth: 1,
      textStyle: {
        color: "#333"
      },
      formatter: (params: any) => {
        const param = params[1]; // 取前景柱子的数据
        return `${param.name}<br/><span style="display:inline-block;margin-right:5px;border-radius:50%;width:10px;height:10px;background-color:${props.barColor};"></span>数值: ${param.value}`;
      }
    }
  };
});
</script>

<style scoped lang="scss">
.category-bar-chart {
  width: 100%;
  height: 100%;
}
</style>
