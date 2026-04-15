<template>
  <div class="pl-[14px] pt-[14px] pr-[14px] pb-[24px] bg-[#fff] rounded-lg">
    <div class="flex items-center mb-4">
      <div class="h-[16px] w-[4px] bg-[#D9001B] mr-[11px]" />
      <span class="text-[16px] text-[#000] font-bold">研发效率-开发周期</span>
    </div>
    <DevelopDetailTable
      v-model:table-data="tableData"
      :table-headers="tableHeaders"
      :tab="DictOnlineCode.CATEGORY"
    />
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted, watch } from "vue";
import DevelopDetailTable from "../components/DevelopDetailTable/index.vue";
import { DateTypeCode, DictOnlineCode } from "@/utils/staticData";
import {
  getOnlineSaleDetailTableSeriesDay,
  getOnlineSaleDetailTableSeriesWeek,
  getOnlineSaleDetailTableSeriesMonth,
  getOnlineSaleDetailTableSeriesCustom
} from "@/api/sales/online";

type Prop = {
  opts: {
    tab: string;
    month: string;
    dateRange: string[];
  };
};

const props = withDefaults(defineProps<Prop>(), {});

const tableData = ref([]);

const tableHeaders = ref([]);

watch(
  () => props.opts,
  () => {
    initDataTable();
  },
  { deep: true }
);

onMounted(() => {
  initDataTable();
});

// 初始化table的展示数据
const initDataTable = () => {
  let def;
  const opts = {
    category: "",
    data_tab: DictOnlineCode.CATEGORY,
    data_channel: "",
    data_type: "budget",
    measure_type: "amt"
  };
  if (props.opts.tab === DateTypeCode.DAY) {
    def = getOnlineSaleDetailTableSeriesDay({
      ...opts
    });
  } else if (props.opts.tab === DateTypeCode.WEEK) {
    def = getOnlineSaleDetailTableSeriesWeek({
      ...opts
    });
  } else if (props.opts.tab === DateTypeCode.MONTH) {
    def = getOnlineSaleDetailTableSeriesMonth({
      ...opts,
      year_month: props.opts.month
    });
  } else if (props.opts.tab === DateTypeCode.CUSTOM) {
    def = getOnlineSaleDetailTableSeriesCustom({
      ...opts,
      start_dt: props.opts.dateRange[0],
      end_dt: props.opts.dateRange[1]
    });
  }
  def.then(res => {
    const result = res.data?.list || [];
    tableData.value = result.filter(item => {
      item.optCategory = item.category;
      return item.td_data.some(val => val.sale_amt > 0);
    });
    tableHeaders.value = result[0]?.td_data.map(item => item.dt) || [];
  });
};
</script>

<!-- <style lang="scss" scoped></style> -->
