<template>
  <div class="flex-1 flex flex-col">
    <p class="color-333333 text-[12px] leading-[18px] mt-[20px]">{{ title }}销售趋势</p>
    <div class="w-full h-[500px]">
      <LineCharts
        v-show="isShow"
        class="w-full h-full"
        :xAxisData="xAxisData"
        :yAxisData="yAxisData"
        :seriesData="seriesData"
        :legendData="legend"
      />
      <div v-show="!isShow" class="h-[100%] w-full flex items-center justify-center">
        <span class="text-[12px] leading-[18px] text-[#adadad]">暂无相关统计数据</span>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { nextTick, ref, watch } from "vue";
import LineCharts from "@/views/components/lineCharts.vue";
import { div, integerNum, mul, toFixed } from "@/utils/caculate";

type Prop = {
  title?: string;
  isMatch?: boolean;
  trendData?: any[];
  unit?: string;
};

const props = defineProps<Prop>();

const xAxisData = ref([]);
const yAxisData = ref([]);
const seriesData = ref([]);
const legend = ref({ right: 0, top: 0, icon: "rect", data: [] });
const isShow = ref(true);

watch(
  () => props.trendData,
  newVal => {
    setTrendData(newVal);
    nextTick(() => {
      isShow.value = newVal.length > 0;
    });
  },
  { deep: true }
);

const setTrendData = newVal => {
  xAxisData.value = newVal[0]?.td_data?.map(item => item.dt);
  let amtMax = 0;
  let priceMax = 0;
  newVal.forEach(item => {
    const list = item.td_data?.map(val => val.sales_amt);
    const arr = item.td_data?.map(val => val.avg_price);
    amtMax = Math.max(amtMax, Math.max(...list));
    priceMax = Math.max(priceMax, Math.max(...arr));
  });
  const divide = 5;
  const yAmtInterval = integerNum(Number(toFixed(div(amtMax, divide), 2)), 0);
  const yPriceInterval = integerNum(Number(toFixed(div(priceMax, divide), 2)), 0);
  const yAmtMax = integerNum(mul(yAmtInterval, divide + 1), 0);
  const yPriceMax = integerNum(mul(yPriceInterval, divide + 1), 0);
  const legendData = [];
  newVal.forEach(item => {
    legendData.push({
      name: item.model + (props.unit === "万" ? "销额" : "销量"),
      icon: "roundRect",
      width: 10,
      height: 10
    });
    legendData.push({
      name: item.model + "价格",
      icon: "roundRect",
      width: 10,
      height: 10
    });
  });
  legend.value.data = legendData;
  yAxisData.value = [
    {
      type: "value",
      name: "单位/" + props.unit,
      min: 0,
      max: yAmtMax,
      interval: yAmtInterval,
      axisLine: { show: true, lineStyle: { color: "#ADADAD" } },
      splitLine: { show: false }
    },
    {
      type: "value",
      name: "单位/元",
      min: 0,
      max: yPriceMax,
      interval: yPriceInterval,
      axisLine: { show: true, lineStyle: { color: "#ADADAD" } },
      splitLine: { show: false }
    }
  ];
  const amtArr = newVal.map(item => ({
    name: item.model + (props.unit === "万" ? "销额" : "销量"),
    type: "bar",
    tooltip: {
      valueFormatter: function (value) {
        return value + ` ${props.unit}`;
      }
    },
    data: item.td_data?.map(val => val.sales_amt)
  }));

  const priceArr = newVal.map(item => ({
    name: item.model + "价格",
    type: "line",
    tooltip: {
      valueFormatter: function (value) {
        return value + " 元";
      }
    },
    yAxisIndex: 1,
    data: item.td_data?.map(val => val.avg_price),
    showSymbol: item.td_data?.length <= 1,
    smooth: true
  }));

  seriesData.value = amtArr.concat(priceArr);
};
</script>

<!-- <style lang="scss" scoped></style> -->
