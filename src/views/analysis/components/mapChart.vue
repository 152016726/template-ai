<!-- 地图图 -->
<template>
  <div class="w-[500px] h-[400px]">
    <VueEcharts
      ref="echartsRef"
      v-model:options="echartsOptions"
      @series-click="handleSeriesClick"
      @resize="onResize"
      @click="handleClick"
    />
  </div>
</template>

<script lang="ts" setup>
import VueEcharts from "@/components/VueEcharts";
import { type EChartsOption, type EChartsCoreOption } from "echarts";
import * as echarts from "echarts";
import { ref, useTemplateRef, computed, onMounted } from "vue";
import { fetchJson } from "@/api/map";

type Props = {
  title?: string;
  rate?: number;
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

const echartsOptions = ref<EChartsCoreOption>({});

onMounted(() => {
  fetchJson("https://geo.datav.aliyun.com/areas_v3/bound/100000_full.json").then(res => {
    echarts.registerMap("china", res);
    echartsOptions.value = {
      tooltip: {
        trigger: "item",
        showDelay: 0,
        transitionDuration: 0.2
      },
      toolbox: {
        show: true,
        orient: "vertical",
        left: "right",
        top: "center",
        feature: {
          dataView: { readOnly: false },
          restore: {},
          saveAsImage: {}
        }
      },
      visualMap: {
        min: 800,
        max: 50000,
        text: ["High", "Low"],
        realtime: false,
        calculable: true,
        inRange: {
          color: ["lightskyblue", "yellow", "orangered"]
        }
      },
      series: [
        {
          name: "china PopEstimates",
          type: "map",
          roam: true,
          map: "china",
          emphasis: {
            label: {
              show: true
            }
          },
          data: [
            { name: "广东省", value: 4822023 },
            { name: "广西省", value: 731449 },
            { name: "福建省", value: 6553255 }
          ]
        }
      ]
    };
  });
});

const handleSeriesClick = (params: any) => {
  emit("node-click", params);
};

const handleClick = (params: any) => {
  emit("click", params);
};
</script>
