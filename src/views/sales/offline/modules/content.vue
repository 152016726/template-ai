<template>
  <div class="bg-[#fff] px-[24px] py-[18px] min-h-[500px]">
    <el-tabs v-model="activeName" class="demo-tabs" @tab-click="handleClick">
      <el-tab-pane
        v-for="item in tabList"
        :key="item.label"
        :label="item.label"
        :name="item.name"
        :disabled="!['sale', 'product', 'market'].includes(item.name)"
      >
        <Index
          v-if="activeName === 'sale' && item.name === 'sale'"
          :cardList="dataList"
          :opts="opts"
        />
        <ProductPart
          v-if="activeName === 'product' && item.name === 'product'"
          :tabList="keyDict"
          :opts="opts"
        />
        <MarketPart
          v-if="activeName === 'market' && item.name === 'market'"
          :tabList="keyDict"
          :opts="opts"
        />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script lang="ts" setup>
import { ref, watch } from "vue";
import Index from "./parts/salePart/index.vue";
import { type KeyDictRes } from "@/api/dict";
import { DateTypeCode } from "@/utils/staticData";
import {
  getOnlineSaleAmtDay,
  getOnlineSaleAmtWeek,
  getOnlineSaleAmtMonth,
  getOnlineSaleAmtCustom
} from "@/api/sales/online";
import ProductPart from "./parts/productPart/index.vue";
import MarketPart from "./parts/marketPart/index.vue";

defineOptions({
  name: "SalesOffContent"
});

type Prop = {
  opts?: {
    tab: string;
    month: string;
    dateRange: string[];
  };
  keyDict: KeyDictRes[];
};

const props = defineProps<Prop>();

const tabList = ref([
  {
    label: "销售",
    name: "sale"
  },
  {
    label: "零售",
    name: "retail"
  },
  {
    label: "产品",
    name: "product"
  },
  {
    label: "推广",
    name: "promote"
  },
  {
    label: "市场",
    name: "market"
  },
  {
    label: "用户服务",
    name: "userService"
  },
  {
    label: "费用",
    name: "expense"
  },
  {
    label: "利润",
    name: "profit"
  }
]);

const activeName = ref("sale");
const handleClick = (tab: any) => {
  console.log(tab);
};

const dataList = ref([]);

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
      return Object.assign(
        {
          title: item.dict_value,
          source_key: item.dict_key
          // amount: result.sales_amt, // 销售额
          // rate: mul(result.ach_rate, 100), // 达成率
          // proportion: mul(result.channel_share, 100) + "%" // 占比
        },
        result
      );
    })
  );
};
</script>

<style lang="scss" scoped>
.demo-tabs {
  :deep(.el-tabs__nav-wrap::after) {
    background-color: transparent;
  }

  :deep(.el-tabs__item) {
    height: 35px;
    padding: 0 16px;
    font-size: 16px;
  }

  :deep(.el-tabs__header) {
    margin-bottom: 23px;
  }
}
</style>
