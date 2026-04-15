<template>
  <div class="market-trend-chart flex-1">
    <div class="chart-header mb-[10px]">
      <span class="text-[14px] font-medium text-[#333333]">{{ title }}</span>
    </div>
    <div class="chart-container">
      <VueEcharts
        ref="chartRef"
        v-model:options="chartOptions"
        :style="{ width: '100%', height: chartHeight + 'px' }"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import VueEcharts from "@/components/VueEcharts";
import type { EChartsOption } from "echarts";

// 定义月度数据接口
interface MonthData {
  month: string; // 月份，如 "1月"
  retailAmount: number; // 零售额
  yearOnYear: number; // 同比增长率
}

// 定义组件 Props 接口
interface Props {
  title?: string;
  dataList?: MonthData[];
  chartHeight?: number;
}

const props = withDefaults(defineProps<Props>(), {
  title: "规模走势",
  chartHeight: 300,
  dataList: () => [
    { month: "1月", retailAmount: 300, yearOnYear: 240 },
    { month: "2月", retailAmount: 240, yearOnYear: 140 },
    { month: "3月", retailAmount: 245, yearOnYear: 140 },
    { month: "4月", retailAmount: 240, yearOnYear: 140 },
    { month: "5月", retailAmount: 240, yearOnYear: 140 },
    { month: "6月", retailAmount: 180, yearOnYear: 140 },
    { month: "7月", retailAmount: 290, yearOnYear: 140 },
    { month: "8月", retailAmount: 0, yearOnYear: 0 },
    { month: "9月", retailAmount: 0, yearOnYear: 0 },
    { month: "10月", retailAmount: 0, yearOnYear: 0 },
    { month: "11月", retailAmount: 0, yearOnYear: 0 },
    { month: "12月", retailAmount: 0, yearOnYear: 0 }
  ]
});

const chartRef = ref();

// ECharts 配置
const chartOptions = computed<EChartsOption>(() => {
  const months = props.dataList.map(item => item.month);
  const retailAmounts = props.dataList.map(item => item.retailAmount);
  const yearOnYears = props.dataList.map(item => item.yearOnYear);

  return {
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "cross",
        crossStyle: {
          color: "#999"
        }
      },
      formatter: (params: any) => {
        let result = `${params[0].name}<br/>`;
        params.forEach((item: any) => {
          if (item.seriesName === "零售额") {
            result += `${item.marker}${item.seriesName}: ${item.value}<br/>`;
          } else {
            result += `${item.marker}${item.seriesName}: ${item.value}<br/>`;
          }
        });
        return result;
      }
    },
    legend: {
      data: ["零售额", "同比增长率"],
      top: 0,
      right: 0,
      textStyle: {
        fontSize: 12,
        color: "#666"
      }
    },
    grid: {
      left: "3%",
      right: "4%",
      bottom: "3%",
      top: "15%",
      containLabel: true
    },
    xAxis: {
      type: "category",
      data: months,
      axisPointer: {
        type: "shadow"
      },
      axisLine: {
        lineStyle: {
          color: "#E5E5E5"
        }
      },
      axisLabel: {
        color: "#666",
        fontSize: 12
      }
    },
    yAxis: [
      {
        type: "value",
        name: "",
        min: 0,
        max: 350,
        interval: 50,
        axisLabel: {
          color: "#666",
          fontSize: 12
        },
        axisLine: {
          show: false
        },
        axisTick: {
          show: false
        },
        splitLine: {
          lineStyle: {
            color: "#F0F0F0",
            type: "dashed"
          }
        }
      },
      {
        type: "value",
        name: "",
        min: 0,
        max: 300,
        interval: 50,
        axisLabel: {
          color: "#666",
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
      }
    ],
    series: [
      {
        name: "零售额",
        type: "bar",
        barWidth: "40%",
        data: retailAmounts,
        itemStyle: {
          color: "#4A90E2",
          borderRadius: [0, 0, 0, 0]
        },
        emphasis: {
          itemStyle: {
            color: "#357ABD"
          }
        }
      },
      {
        name: "同比增长率",
        type: "line",
        yAxisIndex: 1,
        data: yearOnYears,
        smooth: false,
        symbol: "circle",
        symbolSize: 6,
        itemStyle: {
          color: "#FF6B6B"
        },
        lineStyle: {
          color: "#FF6B6B",
          width: 2
        },
        emphasis: {
          itemStyle: {
            color: "#FF6B6B",
            borderColor: "#fff",
            borderWidth: 2
          }
        }
      }
    ]
  };
});
</script>

<style lang="scss" scoped>
.market-trend-chart {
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
