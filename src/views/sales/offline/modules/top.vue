<template>
  <div class="bg-[#fff] px-[24px] py-[18px] mb-[12px]">
    <SalePiePart :opts="opts" @handleClick="handleClick" />
    <div class="flex w-full gap-[40px]">
      <SaleBar
        :title="`渠道${SALE_DATE_TYPE.find(item => item.value === opts.tab)?.label}销售达成`"
        :dataList="dataList"
        @handleClick="handleClick"
      />
      <Trend
        :channel="currentChannel"
        :channelText="dataList.find(item => item.dict_key === currentChannel)?.title"
        :opts="opts"
      />
    </div>
  </div>
</template>
<script lang="ts" setup>
import { ref, watch } from "vue";
import Trend from "./components/trend/index.vue";
import SalePiePart from "./components/salePiePart/index.vue";
import SaleBar from "@/views/components/saleBar.vue";
import { type KeyDictRes } from "@/api/dict";
import {
  getOnlineSaleAmtDay,
  getOnlineSaleAmtWeek,
  getOnlineSaleAmtMonth,
  getOnlineSaleAmtCustom
} from "@/api/sales/online";
import { DateTypeCode, SALE_DATE_TYPE } from "@/utils/staticData";
import { mul } from "@/utils/caculate";

type Prop = {
  opts?: {
    tab: string;
    month: string;
    dateRange: string[];
  };
  keyDict: KeyDictRes[];
};

const props = defineProps<Prop>();

const dataList = ref([]);

const currentChannel = ref("");

const handleClick = (item: { title?: string; dict_key?: string }) => {
  currentChannel.value = item.dict_key;
};

watch(
  () => props.keyDict,
  () => {
    initDataList();
  }
);

watch(
  () => props.opts,
  () => {
    initDataList();
  },
  { deep: true }
);

// 初始化数据
const initData = (opts: { channel: string }) => {
  if (props.opts.tab === DateTypeCode.DAY) {
    return getOnlineSaleAmtDay(opts);
  } else if (props.opts.tab === DateTypeCode.WEEK) {
    return getOnlineSaleAmtWeek(opts);
  } else if (props.opts.tab === DateTypeCode.MONTH) {
    return getOnlineSaleAmtMonth(Object.assign(opts, { year_month: props.opts.month }));
  } else if (props.opts.tab === DateTypeCode.CUSTOM) {
    return getOnlineSaleAmtCustom(
      Object.assign(opts, {
        start_dt: props.opts.dateRange[0],
        end_dt: props.opts.dateRange[1]
      })
    );
  }
};

// 渠道数据初始化
const initDataList = async () => {
  dataList.value = await Promise.all(
    props.keyDict.map(async item => {
      const { data } = await initData({ channel: item.dict_key });
      const result = data?.length > 0 ? data[0] : {};
      return {
        title: item.dict_value,
        dict_key: item.dict_key,
        amount: result.sales_amt, // 销售额
        rate: mul(result.ach_rate, 100), // 达成率
        proportion: mul(result.channel_share, 100) + "%" // 占比
      };
    })
  );
};
</script>
