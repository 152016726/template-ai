<template>
  <div class="channel-map w-full h-full min-h-[320px]">
    <VueEcharts ref="echartsRef" :options="chartOptions" class="w-full h-full" />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from "vue";
import VueEcharts from "@/components/VueEcharts";
import * as echarts from "echarts";
import { fetchJson } from "@/api/map";

const props = defineProps<{
  mapData?: any[];
}>();

const chartOptions = ref({});

const updateChart = () => {
  chartOptions.value = {
    tooltip: {
      trigger: "item"
    },
    visualMap: {
      show: false,
      min: 0,
      max: 100,
      inRange: {
        color: ["#85B2FF", "#3B82F6"] // Blue shades
      }
    },
    series: [
      {
        name: "Store Distribution",
        type: "map",
        map: "china",
        roam: false,
        zoom: 1.2,
        label: {
          show: false
        },
        itemStyle: {
          areaColor: "#f5f7fa",
          borderColor: "#d9d9d9",
          borderWidth: 1
        },
        emphasis: {
          itemStyle: {
            areaColor: "#b2d1ff"
          },
          label: {
            show: false
          }
        },
        select: {
          itemStyle: {
            areaColor: "#3B82F6"
          }
        },
        data:
          props.mapData && props.mapData.length > 0
            ? props.mapData
            : [
                // Mock data to highlight some provinces
                { name: "河北省", value: 80, itemStyle: { areaColor: "#4C83FF" } },
                { name: "河南省", value: 70, itemStyle: { areaColor: "#4C83FF" } },
                { name: "山东省", value: 60, itemStyle: { areaColor: "#85B2FF" } },
                { name: "湖南省", value: 50, itemStyle: { areaColor: "#AACCFF" } }
              ]
      }
    ]
  };
};

onMounted(() => {
  // Use Alibaba generic GeoJSON for China (ADCode 100000)
  // In a real app, this should be a local asset or a stable CDN
  fetchJson("https://geo.datav.aliyun.com/areas_v3/bound/100000_full.json").then((geoJson: any) => {
    echarts.registerMap("china", geoJson);
    updateChart();
    watch(() => props.mapData, updateChart, { deep: true });
  });
});
</script>
