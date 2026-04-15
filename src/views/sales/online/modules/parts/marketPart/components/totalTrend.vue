<template>
  <div class="flex-1 flex flex-col">
    <p class="color-333333 text-[12px] leading-[18px] mt-[20px]">总大盘趋势</p>
    <div class="w-full h-[500px]">
      <LineCharts
        class="w-full h-full"
        :seriesData="seriesData"
        :legendData="legendData"
        :yAxisData="yAxisData"
      />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, watch } from "vue";
import LineCharts from "@/views/components/lineCharts.vue";
import { div, sub, mul, toFixed, add, formatNum } from "@/utils/caculate";

type Prop = {
  totalData?: any[];
};

const props = defineProps<Prop>();

const seriesData = ref([]);
const legendData = ref({
  data: [
    {
      name: "今年",
      icon: "roundRect"
    },
    {
      name: "去年",
      icon: "roundRect"
    }
  ],
  top: "5%",
  left: "center"
});
const yAxisData = ref([]);

watch(
  () => props.totalData,
  newVal => {
    const amtList = newVal?.map(item => +toFixed(item.amt, 2));
    const percentList = newVal?.map(item => item.percent);
    const yoy_amtList = newVal?.map(item => item.yoy_amt);
    const interval = div(sub(Math.max(...percentList), Math.min(...percentList)), 5);
    const max = Math.max(...percentList);
    seriesData.value = [
      {
        name: "今年",
        icon: "roundRect",
        type: "line",
        showSymbol: amtList.length <= 1,
        data: amtList,
        smooth: true,
        tooltip: {
          valueFormatter: function (value) {
            return formatNum(value);
          }
        }
      },
      {
        name: "去年",
        icon: "roundRect",
        type: "line",
        showSymbol: yoy_amtList.length <= 1,
        data: yoy_amtList,
        smooth: true,
        tooltip: {
          valueFormatter: function (value) {
            return formatNum(value);
          }
        }
      }
      // {
      //   name: "同比",
      //   icon: "roundRect",
      //   type: "line",
      //   yAxisIndex: 1,
      //   showSymbol: false,
      //   data: percentList,
      //   smooth: true,
      //   tooltip: {
      //     valueFormatter: function (value) {
      //       return mul(value, 100) + "%";
      //     }
      //   }
      // }
    ];
    const yDivide = Math.ceil(
      div(
        sub(Math.max(...amtList.concat(yoy_amtList)), Math.min(...amtList.concat(yoy_amtList))),
        5
      )
    );
    yAxisData.value = [
      {
        type: "value",
        min: 0,
        max: Math.ceil(add(Math.max(...amtList.concat(yoy_amtList)), yDivide)),
        interval: yDivide,
        axisLine: { show: true, lineStyle: { color: "#ADADAD" } },
        axisLabel: {
          formatter: "{value}"
        },
        splitLine: { show: false }
      }
      // {
      //   type: "value",
      //   position: "right",
      //   show: false,
      //   min: sub(Math.min(...percentList), interval),
      //   max: Math.ceil(add(max, interval)),
      //   interval: interval,
      //   axisLine: { show: false, lineStyle: { color: "#ADADAD" } },
      //   axisLabel: {
      //     formatter: "{value}"
      //   },
      //   splitLine: { show: false }
      // }
    ];
  },
  { deep: true }
);
</script>
