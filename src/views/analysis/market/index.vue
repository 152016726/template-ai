<template>
  <div class="market-analysis-page">
    <HeaderColumn
      v-model:tab="onlineSalePage.tab"
      v-model:month="onlineSalePage.month"
      v-model:dateRange="onlineSalePage.dateRange"
      class="mb-4"
    >
      <div class="flex items-center text-[#1F2329] font-medium text-[14px]">
        <div class="tencentImg w-[32px] h-[32px] mr-3" />
        <span class="mr-2">公司四大战役：</span>
        <span class="mr-4">
          品牌升级
          <i class="text-[#3370FF] font-semibold ml-1">28</i>
        </span>
        <span class="mr-4">
          产品领先
          <i class="text-[#3370FF] font-semibold ml-1">41</i>
        </span>
        <span class="mr-4">
          市场突破
          <i class="text-[#3370FF] font-semibold ml-1">41</i>
        </span>
        <span>
          极致运营
          <i class="text-[#3370FF] font-semibold ml-1">41</i>
        </span>
      </div>
    </HeaderColumn>
    <div class="content-scroll">
      <Top :opts="onlineSalePage" />
      <Content :opts="onlineSalePage" />
      <Bottom :opts="onlineSalePage" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { reactive, watch, onBeforeMount } from "vue";
import HeaderColumn from "@/components/HeaderColumn";
import Top from "./modules/Top.vue";
import { DateTypeCode } from "@/utils/staticData";
import { getCurrentMonth, getPreDayMonthFirstDay, getPreDay } from "@/utils/tools/validate";
import Content from "./modules/Content.vue";
import Bottom from "./modules/Bottom.vue";

defineOptions({
  name: "AnalysisMarket"
});

const onlineSalePage = reactive({
  tab: DateTypeCode.MONTH,
  month: getCurrentMonth(),
  dateRange: [getPreDayMonthFirstDay(), getPreDay()]
});

watch(
  onlineSalePage,
  () => {
    initData();
  },
  { deep: true }
);

onBeforeMount(() => {
  initData();
});

function initData() {
  console.log("initData");
}
</script>

<style lang="scss" scoped>
.market-analysis-page {
  padding: 16px;
  background-color: #f7f8fa;
  // min-height: calc(100vh - 100px);
}

.content-scroll {
  height: calc(100vh - 173px);
  overflow-y: auto;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-thumb {
    background-color: #dee0e3;
    border-radius: 3px;

    &:hover {
      background-color: #bbbfc4;
    }
  }
}

.tencentImg {
  background: url("@/assets/images/tencent.png") no-repeat center center;
  background-size: cover;
  border-radius: 4px;
}
</style>
