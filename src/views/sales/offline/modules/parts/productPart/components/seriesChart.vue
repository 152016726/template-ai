<template>
  <div class="w-[30%] flex flex-col">
    <p class="color-333333 text-[12px] leading-[18px] mt-[20px]">
      {{ title || "系列" }}销售及内占比
    </p>
    <el-scrollbar max-height="550px" class="w-full">
      <div class="w-full" :style="{ height: cHeight + 'px' }">
        <RankCharts
          v-show="isShow"
          :yAxisData="yAxisData"
          :seriesData="seriesData"
          :markPoint="markPoint"
          :grid="grid"
          :height="cHeight"
          :unit="props.unit"
          @node-click="handleNodeClick"
        />
        <div v-show="!isShow" class="h-[100%] w-full flex items-center justify-center">
          <span class="text-[12px] leading-[18px] text-[#adadad]">暂无相关统计数据</span>
        </div>
      </div>
    </el-scrollbar>
  </div>
</template>

<script lang="ts" setup>
import RankCharts from "@/views/components/rankCharts.vue";
import { watch, ref, nextTick } from "vue";
import { mul } from "@/utils/caculate";

const unitDataHeight = 31; // 每个单位的高度
const minContainHeight = 200; // 最小包含高度

type Prop = {
  value?: string;
  title?: string;
  seritesData?: any[];
  unit?: string;
};

const props = defineProps<Prop>();

const yAxisData = ref([]);
const seriesData = ref([]);
const markPoint = ref([]);
const grid = ref({
  left: "0%",
  right: "10%",
  bottom: "0%",
  containLabel: false
});
const cHeight = ref(400);

const isShow = ref(true);

watch(
  () => props.seritesData,
  newVal => {
    yAxisData.value = newVal?.map(item => item.model);
    seriesData.value = newVal?.map(item => item.sales_amt);
    markPoint.value = newVal?.map(item => {
      return {
        itemStyle: { color: "transparent" },
        symbolOffset: [item.sales_amt < 0 ? "-50%" : "50%", 10],
        label: { color: "#adadad", position: "insideBottom" },
        value: mul(item.relative_share, 100) + "%",
        xAxis: item.sales_amt,
        yAxis: item.model
      };
    });
    cHeight.value =
      newVal.length * unitDataHeight < minContainHeight
        ? minContainHeight
        : newVal.length * unitDataHeight;
    nextTick(() => {
      isShow.value = newVal.length > 0;
    });
  },
  { deep: true }
);

const emit = defineEmits<{
  (e: "update:value", value: string): void;
}>();

const handleNodeClick = (params: any) => {
  emit("update:value", params.name);
};
</script>

<!-- <style lang="scss" scoped></style> -->
