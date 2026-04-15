<template>
  <div>
    <p class="color-333333 text-[12px] leading-[18px]">品牌市场占有率</p>
    <div class="w-[400px] h-[400px]">
      <VueEcharts
        ref="echartsRef"
        v-model:options="echartsOptions"
        @series-click="handleSeriesClick"
        @resize="onResize"
        @click="handleClick"
      />
    </div>
  </div>
</template>
<script lang="ts" setup>
import VueEcharts from "@/components/VueEcharts";
import { type EChartsOption, type EChartsCoreOption } from "echarts";
import { ref, useTemplateRef, computed } from "vue";
import { mul } from "@/utils/caculate";

type Props = {
  dataList?: any;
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

const radius = [60, 70];

const labelOptions = {
  show: true,
  backgroundColor: "#fff",
  formatter: function (params) {
    const res = props.dataList.find(item => item.brand === params.name)?.sale_share_diff;
    return [
      "{a|" + params.name + "市占}",
      "{b|" + mul(params.value || 1, 100) + "%}",
      "{c|同比：}{" + (res > 0 ? "e" : "d") + "|" + mul(res, 100) + "%}"
    ].join("\n");
  },
  rich: {
    a: {
      color: "#333",
      fontSize: 14
    },
    b: {
      color: "#333",
      fontSize: 24,
      fontWeight: 700,
      padding: [8, 0]
    },
    c: {
      fontSize: 12,
      color: "#adadad"
    },
    d: {
      fontSize: 12,
      color: "#d9001b"
    },
    e: {
      fontSize: 12,
      color: "#06C913"
    }
  }
};

const echartsOptions = computed({
  get: () => {
    return {
      tooltip: {
        trigger: "item"
      },
      legend: {
        top: "center",
        right: "0%",
        orient: "vertical",
        icon: "circle",
        itemWidth: 10,
        itemHeight: 10
      },
      grid: {
        left: 0,
        top: 0
      },
      color: [
        "#f10215",
        "#1BCEBF",
        "#3370EB",
        "#FFC60A",
        "#ED6D0C",
        "#DCA1E4",
        "#25B2E5",
        "#6DCDEB",
        "#288FCB",
        "#94B5F5",
        "#8F61D1"
      ],
      series: [
        {
          type: "pie",
          radius: radius,
          avoidLabelOverlap: false,
          emphasis: {
            show: true,
            label: Object.assign({}, labelOptions, {
              width: 100,
              height: 68
            })
          },
          label: Object.assign({}, labelOptions, {
            position: "center",
            formatter: function () {
              const res = props.dataList[0];
              return [
                "{a|" + res?.brand + "市占}",
                "{b|" + mul(res?.sale_share || 1, 100) + "%}",
                "{c|同比：}{" +
                  (res?.sale_share_diff > 0 ? "e" : "d") +
                  "|" +
                  mul(res?.sale_share_diff, 100) +
                  "%}"
              ].join("\n");
            }
          }),
          labelLine: {
            show: false
          },
          data: props.dataList.map((item: any, index: number) => {
            return Object.assign({
              value: item.sale_share,
              name: item.brand,
              tooltip: {
                formatter: getTargetText
              }
            });
          })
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

const getTargetText = params => {
  return `<div>
      <div>${params.name}市占</div>
      <div>${mul(params.value || 1, 100)}%</div>
  </div>`;
};
</script>

<!-- <style lang="scss" scoped></style> -->
