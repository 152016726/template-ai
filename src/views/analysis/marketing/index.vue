<template>
  <div class="px-[16px] py-[12px]">
    <HeaderColumn
      v-model:tab="onlineSalePage.tab"
      v-model:month="onlineSalePage.month"
      v-model:dateRange="onlineSalePage.dateRange"
      class="mb-[12px]"
    >
      <div class="flex items-center">
        <span class="text-[12px]">{{ dateStr }}销售：</span>
        <i class="not-italic ml-[4px] text-[16px] font-bold">{{ formatColumnNum(amt) }}</i>
        <i class="not-italic ml-[6px] mr-[4px]" :class="[rate > 0 ? 'i-svg:up' : 'i-svg:down']" />
        <i class="not-italic text-[12px]" :class="[rate > 0 ? 'color-06C913' : 'color-d9001b']">
          环比{{ formatColumnNum(rate, "%") }}
        </i>
      </div>
    </HeaderColumn>
    <el-scrollbar class="content-scroll">
      <Top :opts="onlineSalePage" />
      <Content :opts="onlineSalePage" />
    </el-scrollbar>
  </div>
</template>
<script lang="ts" setup>
import { ref, reactive, computed, watch, onBeforeMount } from "vue";
import HeaderColumn from "@/components/HeaderColumn";
import Top from "./modules/top.vue";
import Content from "./modules/content.vue";
import { DateTypeCode } from "@/utils/staticData";
import { getCurrentMonth, getPreDayMonthFirstDay, getPreDay } from "@/utils/tools/validate";
import { useRoute } from "vue-router";
import {
  getOperationsMomAmtDay,
  getOperationsMomAmtWeek,
  getOperationsMomAmtMonth,
  getOperationsMomAmtCustom
} from "@/api/analysis/onlineShop";
import { formatColumnNum } from "@/utils/caculate";
const route = useRoute();

defineOptions({
  name: "AnalysisMarketing"
});

const amt = ref(0);
const rate = ref(0);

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

const dateStr = computed(() => {
  switch (onlineSalePage.tab) {
    case DateTypeCode.MONTH:
      return onlineSalePage.month;
    case DateTypeCode.WEEK:
      return "上周";
    case DateTypeCode.DAY:
      return "昨日";
    case DateTypeCode.CUSTOM:
      return onlineSalePage.dateRange[0] + "至" + onlineSalePage.dateRange[1];
  }
  return null;
});

onBeforeMount(() => {
  initData();
});

const initData = () => {
  let def;
  if (onlineSalePage.tab === DateTypeCode.DAY) {
    def = getOperationsMomAmtDay();
  } else if (onlineSalePage.tab === DateTypeCode.WEEK) {
    def = getOperationsMomAmtWeek();
  } else if (onlineSalePage.tab === DateTypeCode.MONTH) {
    def = getOperationsMomAmtMonth({
      year_month: onlineSalePage.month
    });
  } else if (onlineSalePage.tab === DateTypeCode.CUSTOM) {
    def = getOperationsMomAmtCustom({
      start_dt: onlineSalePage.dateRange[0],
      end_dt: onlineSalePage.dateRange[1]
    });
  }
  def.then(res => {
    const { sale_amt, mom_growth } = res.data[0] || {};
    amt.value = sale_amt;
    rate.value = mom_growth;
  });
};
</script>
<style lang="scss" scoped>
.content-scroll {
  height: calc(100vh - 165px);
}
</style>
