<template>
  <div class="sku-contrib-chart">
    <div class="chart-header mb-[10px]">
      <span class="text-[14px] font-medium text-[#333333]">{{ title }}</span>
    </div>
    <div class="chart-container">
      <VueEcharts ref="chartRef" v-model:options="chartOptions" :style="chartStyle" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import VueEcharts from "@/components/VueEcharts";
import type { EChartsOption } from "echarts";

// 定义数据接口
interface ChartItem {
  brand: string;
  value: number;
}

// 定义组件 Props 接口
interface Props {
  title?: string;
  dataList?: ChartItem[];
  chartHeight?: number;
}

const props = withDefaults(defineProps<Props>(), {
  title: "线上SKU贡献额",
  chartHeight: 300,
  dataList: () => [
    { brand: "美的", value: 295 },
    { brand: "海尔", value: 245 },
    { brand: "林内", value: 195 },
    { brand: "万和", value: 165 },
    { brand: "万家乐", value: 135 }
  ]
});

const chartRef = ref();

// ECharts 配置
const chartOptions = computed<EChartsOption>(() => {
  const brands = props.dataList.map(item => item.brand);
  const values = props.dataList.map(item => item.value);

  return {
    tooltip: {
      trigger: "item",
      formatter: "{b}: {c}"
    },
    grid: {
      left: "3%",
      right: "4%",
      bottom: "3%",
      top: "10%",
      containLabel: true
    },
    xAxis: {
      type: "category",
      data: brands,
      axisTick: {
        show: false
      },
      axisLine: {
        show: false
      },
      axisLabel: {
        color: "#999",
        fontSize: 12,
        interval: 0
      }
    },
    yAxis: {
      type: "value",
      min: 100,
      max: 300,
      interval: 50,
      axisLabel: {
        color: "#999",
        fontSize: 12
      },
      axisLine: {
        show: false
      },
      axisTick: {
        show: false
      },
      splitLine: {
        show: false
      }
    },
    series: [
      {
        data: values,
        type: "bar",
        barWidth: 20,
        itemStyle: {
          color: (params: any) => {
            if (params.name === "万家乐") {
              return "#D9001B";
            }
            return "#1890FF"; // Blue color similar to image
          },
          borderRadius: 0
        },
        label: {
          show: false
        }
      }
    ]
  };
});
</script>

<style lang="scss" scoped>
.sku-contrib-chart {
  .chart-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .chart-container {
    width: 100%;
  }
}
</style>
