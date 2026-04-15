<template>
  <div class="px-[16px] py-[12px]">
    <HeaderColumn
      v-model:tab="onlineSalePage.tab"
      v-model:month="onlineSalePage.month"
      v-model:dateRange="onlineSalePage.dateRange"
      class="mb-[12px]"
    >
      <div v-if="route.path.includes('Test')" class="flex items-center">
        <span class="text-[12px]">昨日销售：</span>
        <i class="not-italic ml-[4px] text-[16px] font-bold">34325万</i>
        <i class="not-italic i-svg:up ml-[6px] mr-[4px]" />
        <i class="not-italic text-[#06C913]">环比13.8%</i>
      </div>
    </HeaderColumn>
    <el-scrollbar class="content-scroll">
      <Top v-if="route.path.includes('Test')" :opts="onlineSalePage" />
      <Content v-if="route.path.includes('Test')" :opts="onlineSalePage" />
    </el-scrollbar>
  </div>
</template>
<script lang="ts" setup>
import { ref, reactive } from "vue";
import HeaderColumn from "@/components/HeaderColumn";
import Top from "./modules/top.vue";
import Content from "./modules/content.vue";
import { DateTypeCode } from "@/utils/staticData";
import { getCurrentMonth, getPreDayMonthFirstDay, getPreDay } from "@/utils/tools/validate";
import { useRoute } from "vue-router";
const route = useRoute();

defineOptions({
  name: "AnalysisCockpit"
});

const onlineSalePage = reactive({
  tab: DateTypeCode.MONTH,
  month: getCurrentMonth(),
  dateRange: [getPreDayMonthFirstDay(), getPreDay()]
});
</script>
<style lang="scss" scoped>
.content-scroll {
  height: calc(100vh - 165px);
}
</style>
