<template>
  <div class="alibaba px-[16px] py-[12px]">
    <HeaderColumn
      v-model:tab="onlineSalePage.tab"
      v-model:month="onlineSalePage.month"
      v-model:dateRange="onlineSalePage.dateRange"
      class="mb-[12px]"
    >
      <div class="flex items-center text-[#383838] font-bold">
        <div class="tencentImg w-[31px] h-[31px] mr-[15px]" />
        <span>公司四大战役：</span>
        <span>
          品牌升级
          <i class="text-[#1E70FF]">28</i>
          ，
        </span>
        <span>
          产品领先
          <i class="text-[#1E70FF]">41</i>
          ，
        </span>
        <span>
          市场突破
          <i class="text-[#1E70FF]">41</i>
          ，
        </span>
        <span>
          极致运营
          <i class="text-[#1E70FF]">41</i>
        </span>
      </div>
    </HeaderColumn>
    <div class="content-scroll">
      <Top :opts="onlineSalePage" />
      <Content :opts="onlineSalePage" />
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

defineOptions({
  name: "AnalysisBusiness"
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
.content-scroll {
  height: calc(100vh - 165px);
}

.tencentImg {
  background: url("@/assets/images/tencent.png") no-repeat center center;
  background-size: cover;
}
</style>
