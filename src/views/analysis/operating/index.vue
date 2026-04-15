<template>
  <div class="px-[16px] py-[12px]">
    <HeaderColumn
      v-model:tab="onlineSalePage.tab"
      v-model:month="onlineSalePage.month"
      v-model:dateRange="onlineSalePage.dateRange"
      class="mb-[12px]"
    />
    <div class="content-scroll">
      <Top :opts="onlineSalePage" />
      <Content :opts="onlineSalePage" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { reactive, watch, onBeforeMount } from "vue";
import HeaderColumn from "@/components/HeaderColumn";
import { DateTypeCode } from "@/utils/staticData";
import { getCurrentMonth, getPreDayMonthFirstDay, getPreDay } from "@/utils/tools/validate";
import Top from "./modules/Top.vue";
import Content from "./modules/Content.vue";

defineOptions({
  name: "AnalysisOperating"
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
