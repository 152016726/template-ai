<template>
  <VueEcharts
    ref="echartsRef"
    v-model:options="echartsOptions"
    @series-click="handleSeriesClick"
    @resize="onResize"
    @click="handleClick"
  />
</template>

<script lang="ts" setup>
import VueEcharts from "@/components/VueEcharts";
import { formatNum } from "@/utils/caculate";
import { type EChartsOption, type EChartsCoreOption } from "echarts";
import { ref, useTemplateRef, watch } from "vue";

type Prop = {
  xList?: string[]; // x轴数据
  yMax?: number; // y轴最大值
  yInterval?: number; // y轴间隔
  timeType?: string; // 时间类型
  saleAmtList?: any[]; // 销售额列表
  remainingTargetList?: any[]; // 剩余目标列表
  cType?: string; // 计算角度类型 销售、利润率、利润额等 默认销售
  targetList?: any[]; // 目标列表
  legend?: any; // lengend配置
  isSale?: boolean; // 是否来源销售
  grid?: any; // 图表的grid
  isShowLineX?: boolean; // 是否显示x轴线
  isShowLineY?: boolean; // 是否显示y轴线
};

const props = withDefaults(defineProps<Prop>(), {
  xList: () => [
    "1日",
    "2日",
    "3日",
    "4日",
    "5日",
    "6日",
    "7日",
    "9日",
    "10日",
    "11日",
    "12日",
    "13日",
    "14日",
    "15日",
    "16日",
    "17日",
    "18日",
    "19日",
    "20日",
    "21日",
    "22日",
    "23日",
    "24日",
    "25日",
    "26日",
    "27日",
    "28日",
    "29日",
    "30日",
    "31日"
  ], // x轴数据
  yMax: 300, // y轴最大值
  yInterval: 50, // y轴间隔
  timeType: "日", // 时间类型
  saleAmtList: () => [
    100,
    120,
    150,
    200,
    {
      value: 135,
      itemStyle: {
        color: "#D60A22"
      }
    },
    155,
    165,
    100,
    120,
    150,
    200,
    135,
    155,
    165
  ], // 销售额列表
  remainingTargetList: () => [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], // 剩余目标列表
  cType: "销售额", // 计算角度类型 销售额、利润率、利润额等 默认销售
  targetList: () => [], // 目标列表
  legend: () => {}, // lengend配置
  isSale: true, // 是否来源销售
  grid: {}, // 图表的grid
  isShowLineX: true,
  isShowLineY: true
});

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

watch(
  () => props.xList,
  () => {
    initEchartsOptions();
  },
  { deep: true }
);

watch(
  () => props.timeType,
  () => {
    initEchartsOptions();
  }
);

const echartsOptions = ref<EChartsOption | EChartsCoreOption>({
  series: []
});

const initEchartsOptions = () => {
  echartsOptions.value = Object.assign(
    {
      tooltip: {
        trigger: "item"
      },
      legend: Object.assign(
        {
          itemWidth: 10,
          itemHeight: 10,
          data: [
            {
              name: props.timeType + props.cType,
              icon: "rect"
            },
            // props.timeType + "累计剩余目标",
            {
              name: props.timeType + "目标",
              icon: "image://data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAiIGhlaWdodD0iMTAiIHZpZXdCb3g9IjAgMCAxMCAxMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB4PSIwIiB5PSI0IiB3aWR0aD0iMTAiIGhlaWdodD0iMiIgcng9IjEiIGZpbGw9IiNBREFEQUQiIC8+PC9zdmc+"
            }
          ],
          top: 0,
          left: "center"
        },
        props.legend
      ),
      grid: Object.assign(
        {
          left: 0,
          top: 20,
          bottom: 0,
          right: 20
        },
        props.grid
      ),
      xAxis: [
        {
          type: "category",
          axisLine: { show: props.isShowLineX, lineStyle: { color: "#e8eaec" } },
          data: props.xList
        }
      ],
      yAxis: [
        {
          type: "value",
          min: 0,
          max: props.yMax,
          interval: props.yInterval,
          axisLine: { show: props.isShowLineY, lineStyle: { color: "#e8eaec" } },
          axisLabel: {
            formatter: "{value}"
          },
          splitLine: { show: true, lineStyle: { type: "dashed" } }
        }
      ]
    },
    {
      series: [
        {
          name: props.timeType + props.cType,
          type: "bar",
          stack: "one",
          barWidth: 10,
          tooltip: {
            valueFormatter: function (value) {
              return formatNum(value);
            },
            formatter: function (params) {
              return `<div>
                <div>${params.name}</div>
                <div style="display: flex;">
                  <div>
                    <div>${params.seriesName}：</div> 
                    <div>${params.seriesName}目标：</div> 
                  </div>
                  <div>
                    <div>${formatNum(params.value)}</div> 
                    <div>${formatNum(props.targetList[params.dataIndex])}</div> 
                  </div>
                </div>
              </div>`;
            }
          },
          itemStyle: {
            color: "#597FF2"
          },
          emphasis: { disabled: false, focus: true },
          data: props.saleAmtList
        },
        props.targetList.length > 0
          ? {
              name: props.timeType + "目标",
              type: "line",
              tooltip: {
                valueFormatter: function (value) {
                  return formatNum(value);
                }
              },
              showSymbol: false,
              lineStyle: {
                width: 1,
                type: "dashed"
              },
              itemStyle: {
                color: props.isSale ? "#ADADAD" : "#FF5733",
                borderWidth: 1
              },
              endLabel: {
                show: props.isSale,
                formatter: function () {
                  return "{a|目标线}";
                },
                rich: {
                  a: {
                    color: props.isSale ? "#ADADAD" : "#FF5733",
                    fontSize: 12,
                    fontWeight: "normal",
                    padding: [-30, 0, 0, -30]
                  }
                }
              },

              data: props.targetList
            }
          : {}
      ]
    }
  );
};

const handleSeriesClick = (params: any) => {
  emit("node-click", params);
};

const handleClick = (params: any) => {
  emit("click", params);
};
</script>

<!-- <style lang="scss" scoped></style> -->
