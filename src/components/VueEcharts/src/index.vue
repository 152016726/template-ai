<template>
  <div v-loading="loading" class="relative w-full h-full">
    <div
      class="absolute top-0 left-0 w-full h-full ovherflow-hidden transition transition-opacity"
      :class="{ 'opacity-0': loading }"
    >
      <div ref="chartRef" class="w-full h-full" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { EChartsOption, EChartsCoreOption } from "echarts";
import * as echarts from "echarts";
import { ref, useTemplateRef, onMounted, onBeforeUnmount, watch, nextTick } from "vue";
import { useVModel } from "@vueuse/core";
import { useResizeObserver } from "@pureadmin/utils";
import { throttle } from "lodash-es";

type Props = {
  width?: number;
  height?: number;
  options?: EChartsOption | EChartsCoreOption;
};

type Emits = {
  (e: "update:options", value: EChartsOption | EChartsCoreOption): void;
  (e: "click", params: any): void;
  (e: "series-click", params: any): void;
  (e: "resize"): void;
};

const props = withDefaults(defineProps<Props>(), {
  options: () => ({})
});

const emit = defineEmits<Emits>();

const chartOptions = useVModel(props, "options", emit);

// 获取 ref
const chartRef = useTemplateRef("chartRef");
let chartInstance: echarts.ECharts | null = null;

const loading = ref(true);

// 初始化图表
onMounted(async () => {
  if (chartRef.value) {
    chartInstance = echarts.init(chartRef.value);
    chartInstance.on("click", handleClick);
    chartRef.value.addEventListener("click", handleChartsClick);
    renderChart();
    loading.value = false;
    await sleep(600);
    chartInstance?.resize();
    emit("resize");
  }
});

useResizeObserver(window.document.body, () => {
  chartInstance?.resize();
  emit("resize");
});

watch(
  () => [props.width, props.height],
  ([width, height]) => {
    if (chartInstance) {
      chartInstance?.resize(Object.assign({}, width && { width }, height && { height }));
      emit("resize");
    }
  }
);

// 监听 data 变化
watch(
  chartOptions,
  throttle(
    (value, oldValue) => {
      if (JSON.stringify(value) === JSON.stringify(oldValue)) return;
      setOption(chartOptions.value);
    },
    60,
    { leading: false, trailing: true }
  ),
  { deep: true }
);

// 卸载前销毁实例
onBeforeUnmount(() => {
  chartInstance?.off("click", handleClick);
  chartInstance?.dispose();
  chartRef.value?.removeEventListener("click", handleChartsClick);
});

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// 渲染函数
function renderChart() {
  if (!chartInstance) return;
  setOption(chartOptions.value);
}

// 设置数据
const setOption = (options: EChartsCoreOption) => {
  if (!chartInstance) return;
  chartInstance?.clear();
  chartInstance.setOption(options);
  const newOptions = chartInstance.getOption();
  if (newOptions) {
    chartOptions.value = newOptions;
  }
  nextTick(() => {
    chartInstance?.resize();
  });
};

const getOption = () => {
  return chartInstance?.getOption();
};

// 点击事件
const handleClick = (params: any) => {
  if (params.componentType === "series") {
    emit("series-click", params);
  }
};

// 图表点击
const handleChartsClick = (params: any) => {
  emit("click", params);
};

// 设置数据
const getHeight = () => {
  return chartInstance?.getHeight() ?? 0;
};

defineExpose({
  getHeight,
  getOption,
  setOption
});
</script>
