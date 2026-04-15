<template>
  <div class="w-[70%] flex flex-col">
    <div class="flex mb-[18px]">
      <p class="color-333333 text-[12px] leading-[18px]">
        {{
          (channelText || "") +
          (opts.tab === "custom"
            ? "日"
            : SALE_DATE_TYPE.find(item => item.value === opts.tab)?.label) +
          (amtourceList.find(item => item.value === categories)?.label || "销售")
        }}趋势
      </p>
    </div>
    <div class="w-full h-[300px]">
      <BarCharts
        class="w-full h-full"
        :x-list="xList"
        :y-interval="yInterval"
        :y-max="yMax"
        :time-type="timeType"
        :targetList="targetList"
        :sale-amt-list="saleAmtList"
        :remaining-target-list="remainingTargetList"
      />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { SALE_DATE_TYPE } from "@/utils/staticData";
import BarCharts from "@/views/components/barCharts.vue";
import { ref, watch, onMounted } from "vue";
import {
  getOnlineSaleTrendDay,
  getOnlineSaleTrendWeek,
  getOnlineSaleTrendMonth,
  getOnlineSaleTrendCustom,
  getOnlineSaleTimeRange
} from "@/api/sales/online";
import { add, div, mul } from "@/utils/caculate";

type Prop = {
  channel?: string; // 当前请求渠道
  channelText?: string; // 当前请求渠道名称
  opts?: {
    // 当前请求时间类型
    tab: string;
    month: string;
    dateRange: string[];
  };
  amtourceList?: {
    // 当前请求计算角度列表
    label: string;
    value: string;
  }[];
  categories?: string; // 当前请求计算角度
};

const props = withDefaults(defineProps<Prop>(), {
  amtourceList: () => []
});

const xList = ref<string[]>([]);
const yInterval = ref<number>(50);
const yMax = ref<number>(300);
const timeType = ref<string>("");
const targetList = ref<any[]>([]);
const saleAmtList = ref<any[]>([]);
const remainingTargetList = ref<any[]>([]);

watch(
  () => props.opts,
  (cur, prev) => {
    if (cur.tab !== prev.tab) {
      initXList();
    }
    initTrendData();
  },
  { deep: true }
);

watch(
  () => props.channel,
  () => {
    initTrendData();
  }
);

onMounted(() => {
  initTrendData();
});

// 初始化趋势数据
const initTrendData = () => {
  let def;
  if (props.opts.tab === "custom") {
    def = getOnlineSaleTrendCustom({
      start_dt: props.opts.dateRange[0],
      end_dt: props.opts.dateRange[1],
      channel: props.channel
    });
  } else if (props.opts.tab === "day") {
    def = getOnlineSaleTrendDay({ channel: props.channel });
  } else if (props.opts.tab === "week") {
    def = getOnlineSaleTrendWeek({ channel: props.channel });
  } else if (props.opts.tab === "month") {
    def = getOnlineSaleTrendMonth({
      channel: props.channel,
      year_mon: props.opts.month
    });
  }
  def.then(res => {
    if (res.data?.length > 0) {
      const arr = res.data;
      targetList.value = arr?.map(item => item.target_amt);
      saleAmtList.value = arr?.map(item => {
        return item.sales_amt < item.target_amt
          ? {
              value: item.sales_amt,
              itemStyle: {
                color: "#f10235"
              }
            }
          : item.sales_amt;
      });
      xList.value = arr?.map(item => item.biz_date);
      let max, min;
      arr?.forEach(item => {
        if (!max) {
          max = Math.max(item.sales_amt, item.target_amt);
        } else {
          max = Math.max(max, item.sales_amt, item.target_amt);
        }
        if (!min) {
          min = Math.min(item.sales_amt, item.target_amt);
        } else {
          min = Math.min(min, item.sales_amt, item.target_amt);
        }
      });
      let gap = max / 5;
      yInterval.value = Math.ceil(gap / 100) * 100;
      yMax.value = add(yInterval.value, mul(Math.ceil(div(max, 100)), 100));
    }
  });
};

// 获取X轴数据
const initXList = () => {
  getOnlineSaleTimeRange({
    start_dt: props.opts.dateRange[0],
    end_dt: props.opts.dateRange[1],
    type: props.opts.tab
  }).then(res => {
    xList.value = res.data?.map(item => item.dt);
  });
};
</script>
