<template>
  <div class="flex-1 flex flex-col">
    <div class="flex justify-between items-center gap-[12px]">
      <p class="color-333333 text-[12px] leading-[18px] mt-[20px]">各品牌市场占有趋势</p>
      <el-radio-group v-model="type">
        <el-radio v-for="item in B_TYPE_LIST" :key="item.value" v-bind="item" />
      </el-radio-group>
    </div>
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
import { useVModel } from "@vueuse/core";
import LineCharts from "@/views/components/lineCharts.vue";
import { B_TYPE_LIST } from "@/utils/staticData";
import { div, sub, add, toFixed, mul, formatNum } from "@/utils/caculate";

type Prop = {
  brandData?: any[];
  bType?: string;
};

const props = withDefaults(defineProps<Prop>(), {
  bType: "销额"
});

const emit = defineEmits(["update:bType"]);

const type = useVModel(props, "bType", emit);
const seriesData = ref([]);
const legendData = ref({
  data: [],
  top: "5%",
  left: "center"
});
const yAxisData = ref([]);

watch(
  () => props.brandData,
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
              return type.value !== "销额" ? mul(value, 100) + "%" : formatNum(value);
            }
          }
        }
      );
    });
    legendData.value = {
      data: newVal.map(item => ({
        name: item.brand,
        icon: "roundRect"
      })),
      top: "5%",
      left: "center"
    };
    const yDivide = type.value === "销额" ? Math.ceil(div(sub(max, min), 5)) : 0.1;
    max = type.value === "销额" ? Math.ceil(add(max, yDivide)) : add(max, yDivide);
    yAxisData.value = [
      {
        type: "value",
        min: Math.min(0, min),
        max: max,
        interval: yDivide,
        axisLine: { show: true, lineStyle: { color: "#ADADAD" } },
        axisLabel: {
          formatter:
            type.value === "销额"
              ? "{value}"
              : function (value) {
                  return Math.ceil(mul(value, 100)) + "%";
                }
        },
        splitLine: { show: false }
      }
    ];
  },
  { deep: true }
);
</script>
