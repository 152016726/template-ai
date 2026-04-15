<template>
  <div class="bg-white px-[24px] pb-[26px] mb-[10px] relative">
    <div
      class="animate overflow-hidden flex-wrap flex flex-row gap-[12px] w-[100%]"
      :class="{ 'h-[450px]': !isExpand && dataList.length > 3 }"
    >
      <div class="flex gap-[12px] flex-wrap items-end w-[100%]">
        <TopColumn
          v-for="(item, index) in dataList"
          :key="index"
          :title="item.target_tag"
          :dataList="item.list"
        />
      </div>
    </div>
    <div
      v-if="dataList.length > 3"
      class="cursor-pointer absolute bottom-0 left-0 flex items-center justify-center w-[100%]"
      @click="toggleExpand"
    >
      <i class="text-[32px]" :class="!isExpand ? 'i-svg:expand-down' : 'i-svg:expand-up'" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { onBeforeMount, ref, watch } from "vue";
import TopColumn from "@/views/analysis/components/topColumn.vue";
import {
  getOperationsIndicatMonth,
  getOperationsIndicatWeek,
  getOperationsIndicatDay,
  getOperationsIndicatCustom
} from "@/api/analysis/onlineShop";
import { DateTypeCode } from "@/utils/staticData";

defineOptions({
  name: "AnalysisMarketingTop"
});

type Prop = {
  opts?: {
    tab: string;
    month: string;
    dateRange: string[];
  };
};

const props = defineProps<Prop>();

const isExpand = ref(false);

const toggleExpand = () => {
  isExpand.value = !isExpand.value;
};

const dataList = ref([]);

watch(
  () => props.opts,
  () => {
    initData();
  },
  { deep: true }
);

onBeforeMount(() => {
  initData();
});

// 初始化数据
const initData = () => {
  let def;
  if (props.opts.tab === DateTypeCode.DAY) {
    def = getOperationsIndicatDay();
  } else if (props.opts.tab === DateTypeCode.WEEK) {
    def = getOperationsIndicatWeek();
  } else if (props.opts.tab === DateTypeCode.MONTH) {
    def = getOperationsIndicatMonth({ year_month: props.opts.month });
  } else if (props.opts.tab === DateTypeCode.CUSTOM) {
    def = getOperationsIndicatCustom({
      start_dt: props.opts.dateRange[0],
      end_dt: props.opts.dateRange[1]
    });
  }
  def.then(rsp => {
    dataList.value = rsp.data || [];
  });
};
</script>

<style lang="scss" scoped>
.animate {
  transition: all 0.5s;
}
</style>
