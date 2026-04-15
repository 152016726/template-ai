<template>
  <div class="flex items-center gap-[69px]">
    <SalePie
      class="cursor-pointer"
      title="线上销售额达成"
      subTitle="销售额达成"
      isTooltip
      :rate="amtData.ach_rate"
      :growth="amtData.yoy_growth"
      :amt="formatNum(amtData.sales_amt)"
      :target="amtData.sales_tgt"
      :actual="amtData.sales_amt"
      @click="handleClick"
    />
    <SalePie
      title="线上利润达成"
      subTitle="利润率达成"
      isPercent
      :rate="profitData.ach_rate"
      :growth="profitData.profit_margin_yoy_grow"
      :amt="mul(profitData.profit_margin, 100) + '%'"
      :actual_profit="profitData.actual_profit"
      :target="profitData.target_profit"
      :actual="profitData.actual_profit"
    />
  </div>
</template>

<script lang="ts" setup>
import { ref, watch, onBeforeMount } from "vue";
import SalePie from "@/views/components/salePie.vue";
import {
  getOnlineSaleAmtDay,
  getOnlineSaleAmtWeek,
  getOnlineSaleAmtMonth,
  getOnlineSaleAmtCustom,
  getOnlineSaleProfitDay,
  getOnlineSaleProfitWeek,
  getOnlineSaleProfitMonth,
  getOnlineSaleProfitCustom
} from "@/api/sales/online";
import { DateTypeCode } from "@/utils/staticData";
import { mul, formatNum } from "@/utils/caculate";

type Prop = {
  opts?: {
    tab: string;
    month: string;
    dateRange: string[];
  };
};

const props = defineProps<Prop>();

const amtData = ref<any>({});
const profitData = ref<any>({});

const emit = defineEmits<{
  (e: "handleClick", value: { dict_key: string }): void;
}>();

const handleClick = () => {
  emit("handleClick", { dict_key: "" });
};

onBeforeMount(() => {
  initData(props.opts);
});

watch(
  () => props.opts,
  val => {
    initData(val);
  },
  { deep: true }
);

const initData = (val: any) => {
  let amtDef, profitDef;
  if (val.tab === DateTypeCode.DAY) {
    amtDef = getOnlineSaleAmtDay();
    profitDef = getOnlineSaleProfitDay();
  } else if (val.tab === DateTypeCode.WEEK) {
    amtDef = getOnlineSaleAmtWeek();
    profitDef = getOnlineSaleProfitWeek();
  } else if (val.tab === DateTypeCode.MONTH) {
    amtDef = getOnlineSaleAmtMonth({ year_month: val.month });
    profitDef = getOnlineSaleProfitMonth({ year_month: val.month });
  } else if (val.tab === DateTypeCode.CUSTOM) {
    amtDef = getOnlineSaleAmtCustom({
      start_dt: val.dateRange[0],
      end_dt: val.dateRange[1]
    });
    profitDef = getOnlineSaleProfitCustom({
      start_dt: val.dateRange[0],
      end_dt: val.dateRange[1]
    });
  }
  Promise.all([amtDef, profitDef]).then(arr => {
    amtData.value = arr[0].data?.length > 0 ? arr[0].data[0] : {};
    profitData.value = arr[1].data?.length > 0 ? arr[1].data[0] : {};
  });
};
</script>
