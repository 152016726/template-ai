<template>
  <div class="flex-1 flex flex-col">
    <p class="color-333333 text-[12px] leading-[18px]">市场占有率趋势</p>
    <div class="w-full h-[400px]">
      <LineCharts
        class="w-full h-full"
        :seriesData="seriesData"
        :yAxisData="yAxisData"
        :legendData="legendData"
        :color="color"
      />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, watch } from "vue";
import LineCharts from "@/views/components/lineCharts.vue";
import { add, mul, toFixed } from "@/utils/caculate";

type Prop = {
  trendData?: any[];
};

const props = defineProps<Prop>();

const seriesData = ref([]);
const yAxisData = ref([]);
const legendData = ref({
  data: [],
  top: "5%",
  left: "center"
});
const color = ref([
  "#FFC60A",
  "#25B2E5",
  "#6DCDEB",
  "#DCA1E4",
  "#3370EB",
  "#288FCB",
  "#1BCEBF",
  "#ED6D0C",
  "#8F61D1",
  "#f10215"
]);

watch(
  () => props.trendData,
  newVal => {
    let max = 0,
      min = 0;
    seriesData.value = newVal.map(item => {
      const list = item.td_data.map(item => +toFixed(item.amt_share, 4));
      max = Math.max(max, Math.max(...list));
      min = Math.min(min, Math.min(...list));
      return Object.assign(
        {
          name: item.brand,
          icon: "roundRect",
          type: "line",
          showSymbol: list.length <= 1,
          data: list,
          smooth: true
        },
        {
          tooltip: {
            valueFormatter: function (value) {
              return mul(value, 100) + "%";
            }
          }
        }
      );
    });
    legendData.value = {
      data: newVal.map(item => ({
        name: item.brand,
        icon: "circle"
      })),
      top: "5%",
      left: "center",
      itemWidth: 10,
      itemHeight: 10
    };
    const yDivide = 0.1;
    max = +toFixed(add(max, yDivide), 2);
    yAxisData.value = [
      {
        type: "value",
        min: Math.min(0, min),
        max: max,
        interval: yDivide,
        axisLine: { show: true, lineStyle: { color: "#ADADAD" } },
        axisLabel: {
          formatter: function (value) {
            return mul(value, 100) + "%";
          }
        },
        splitLine: { show: false }
      }
    ];
  },
  { deep: true }
);
</script>

<!-- <style lang="scss" scoped></style> -->
