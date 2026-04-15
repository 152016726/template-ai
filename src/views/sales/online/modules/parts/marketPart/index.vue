<template>
  <div class="w-full">
    <div><ButtonTab v-model:value="series" :source="CATEGORY_LIST" /></div>
    <!-- <el-radio-group v-model="channel" class="mt-[10px]">
      <el-radio v-for="item in radioList" :key="item.value" v-bind="item" />
    </el-radio-group> -->
    <div class="w-full flex">
      <TotalTrend :totalData="totalData" />
      <BrandTrend v-model:bType="type" :brandData="brandData" />
    </div>
    <MarketTable :tableData="priceTableData" :tableHeaders="priceTableHeaders" />
  </div>
</template>

<script lang="ts" setup>
import ButtonTab from "@/views/components/buttonTab.vue";
import BrandTrend from "./components/brandTrend.vue";
import TotalTrend from "./components/totalTrend.vue";
import MarketTable from "./components/marketTable.vue";
import { ref, watch, onMounted } from "vue";
import { DateTypeCode, CATEGORY_LIST, B_TYPE_LIST } from "@/utils/staticData";
import { getCurrentMonth } from "@/utils/tools/validate";
import {
  getOnlineSaleSeriesAmtTrendTotal,
  getOnlineSaleSeriesAmtTrendShare,
  getAdsMarketThemeAnalysisPriceTagShare
} from "@/api/sales/online";
import { type KeyDictRes } from "@/api/dict";

type Prop = {
  opts: {
    tab: string;
    month: string;
    dateRange: string[];
  };
  tabList?: KeyDictRes[];
};

const props = withDefaults(defineProps<Prop>(), {
  tabList: () => []
});

defineOptions({
  name: "MarketPart"
});

const series = ref(CATEGORY_LIST[0].value);
const channel = ref("");
// const radioList = ref<{ label: string; value: string }[]>([]);
const totalData = ref([]);
const brandData = ref([]);
const priceTableData = ref([]);
const priceTableHeaders = ref([]);
const type = ref(B_TYPE_LIST[0].value);

// watch(
//   () => props.tabList,
//   () => {
//     initSeriesData();
//   }
// );

// watch(channel, () => {
//   initTotalTrendChart();
//   initBrandTrendChart();
// });

watch(
  () => props.opts,
  () => {
    initTotalTrendChart();
    initBrandTrendChart();
    initPriceTagMarketShare();
  },
  { deep: true }
);

watch(series, () => {
  initTotalTrendChart();
  initBrandTrendChart();
  initPriceTagMarketShare();
});

watch(type, () => {
  initBrandTrendChart();
});

// const initSeriesData = () => {
//   radioList.value = props.tabList.map(item => ({
//     value: item.dict_key,
//     label: item.dict_value
//   }));
//   channel.value = radioList.value[0].value;
// };

// 总大盘趋势
const initTotalTrendChart = () => {
  let def;
  if (props.opts.tab === DateTypeCode.DAY) {
    def = getOnlineSaleSeriesAmtTrendTotal({
      channel: channel.value,
      series: series.value,
      dt: getCurrentMonth()
    });
  } else if (props.opts.tab === DateTypeCode.WEEK) {
    def = getOnlineSaleSeriesAmtTrendTotal({
      channel: channel.value,
      series: series.value,
      dt: getCurrentMonth()
    });
  } else if (props.opts.tab === DateTypeCode.MONTH) {
    def = getOnlineSaleSeriesAmtTrendTotal(
      Object.assign({ channel: channel.value, series: series.value }, { dt: props.opts.month })
    );
  } else if (props.opts.tab === DateTypeCode.CUSTOM) {
    def = getOnlineSaleSeriesAmtTrendTotal(
      Object.assign(
        { channel: channel.value, series: series.value },
        {
          dt: getCurrentMonth(props.opts.dateRange[1])
        }
      )
    );
  }
  def.then(rsp => {
    totalData.value = rsp.data || [];
  });
};

// 品牌趋势
const initBrandTrendChart = () => {
  let def;
  if (props.opts.tab === DateTypeCode.DAY) {
    def = getOnlineSaleSeriesAmtTrendShare({
      type: type.value,
      series: series.value,
      dt: getCurrentMonth()
    });
  } else if (props.opts.tab === DateTypeCode.WEEK) {
    def = getOnlineSaleSeriesAmtTrendShare({
      type: type.value,
      series: series.value,
      dt: getCurrentMonth()
    });
  } else if (props.opts.tab === DateTypeCode.MONTH) {
    def = getOnlineSaleSeriesAmtTrendShare(
      Object.assign({ type: type.value, series: series.value }, { dt: props.opts.month })
    );
  } else if (props.opts.tab === DateTypeCode.CUSTOM) {
    def = getOnlineSaleSeriesAmtTrendShare(
      Object.assign(
        { type: type.value, series: series.value },
        {
          dt: getCurrentMonth(props.opts.dateRange[1])
        }
      )
    );
  }
  def.then(rsp => {
    brandData.value = rsp.data.list || [];
  });
};

// 价格带市场占比
const initPriceTagMarketShare = () => {
  let def;
  if (props.opts.tab === DateTypeCode.DAY) {
    def = getAdsMarketThemeAnalysisPriceTagShare({
      series: series.value,
      dt: getCurrentMonth()
    });
  } else if (props.opts.tab === DateTypeCode.WEEK) {
    def = getAdsMarketThemeAnalysisPriceTagShare({
      series: series.value,
      dt: getCurrentMonth()
    });
  } else if (props.opts.tab === DateTypeCode.MONTH) {
    def = getAdsMarketThemeAnalysisPriceTagShare(
      Object.assign({ series: series.value }, { dt: props.opts.month })
    );
  } else if (props.opts.tab === DateTypeCode.CUSTOM) {
    def = getAdsMarketThemeAnalysisPriceTagShare(
      Object.assign(
        { series: series.value },
        {
          dt: getCurrentMonth(props.opts.dateRange[1])
        }
      )
    );
  }
  def.then(rsp => {
    const { data, priceTags } = rsp.data || {};
    priceTableData.value = data || [];
    priceTableHeaders.value = priceTags || [];
  });
};
onMounted(() => {
  // initSeriesData();
  initTotalTrendChart();
  initBrandTrendChart();
  initPriceTagMarketShare();
});
</script>
