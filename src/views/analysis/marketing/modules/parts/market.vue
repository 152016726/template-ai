<template>
  <ButtonTab v-model:value="category" class="mb-[32px]" :source="amtourceList" />
  <div class="w-full flex items-center gap-[60px]">
    <BrandPieChart :dataList="brandData" />
    <MarketTrendChart :trendData="trendData" />
  </div>
  <div class="flex gap-[80px] justify-around pt-[20px]">
    <RankTable
      v-model:page="onlinePage"
      :tableData="onlineData"
      title="线上品牌排行"
      isShowLink
      @pageChange="initOnlineBrandChart"
    />
    <RankTable
      v-model:page="offlinePage"
      :tableData="offlineData"
      title="线下品牌排行"
      @pageChange="initOfflineBrandChart"
    />
  </div>
</template>

<script lang="ts" setup>
import { ref, watch, onBeforeMount, reactive } from "vue";
import ButtonTab from "@/views/components/buttonTab.vue";
import BrandPieChart from "@/views/analysis/components/brandPieChart.vue";
import MarketTrendChart from "@/views/analysis/components/marketTrendChart.vue";
import RankTable from "@/views/analysis/components/rankTable.vue";
import {
  getOperationsMarketShare,
  getOperationsMarketShareTrend,
  getOperationsMarketShareTable
} from "@/api/analysis/marketing";
import { DateTypeCode } from "@/utils/staticData";

type Prop = {
  opts: {
    tab: string;
    month: string;
    dateRange: string[];
  };
};

const props = withDefaults(defineProps<Prop>(), {});

watch(
  () => props.opts,
  () => {
    initData();
  },
  { deep: true }
);

const category = ref("燃热");
const amtourceList = ref([
  { label: "燃热", value: "燃热" },
  { label: "电热", value: "电热" },
  { label: "燃气灶", value: "燃气灶" },
  { label: "油烟机", value: "油烟机" },
  { label: "消毒柜", value: "消毒柜" }
]);

const brandData = ref([]); // 品牌市占率

const trendData = ref([]); // 市场占有率

const onlineData = ref([]); // 线上
const offlineData = ref([]); // 线下
const onlinePage = ref({
  apiPageNum: 1,
  apiPageSize: 10,
  total: 0
});
const offlinePage = ref({
  apiPageNum: 1,
  apiPageSize: 10,
  total: 0
});

onBeforeMount(() => {
  initData();
});

watch(category, () => {
  initData();
});

const initData = () => {
  initBrandChart();
  initMarketChart();
  initOnlineBrandChart();
  initOfflineBrandChart();
};

// 品牌市占率趋势
const initBrandChart = () => {
  let def;
  if (props.opts.tab === DateTypeCode.CUSTOM) {
    def = getOperationsMarketShare({
      start_dt: props.opts.dateRange[0],
      end_dt: props.opts.dateRange[1],
      category: category.value
    });
  } else {
    def = getOperationsMarketShare({
      start_dt: props.opts.month,
      end_dt: props.opts.month,
      category: category.value
    });
  }
  def.then(rsp => {
    brandData.value = rsp.data || [];
  });
};

// 市场占有率
const initMarketChart = () => {
  let def;
  if (props.opts.tab === DateTypeCode.CUSTOM) {
    def = getOperationsMarketShareTrend({
      start_dt: props.opts.dateRange[0],
      end_dt: props.opts.dateRange[1],
      category: category.value
    });
  } else {
    def = getOperationsMarketShareTrend({
      start_dt: props.opts.month,
      end_dt: props.opts.month,
      category: category.value
    });
  }
  def.then(rsp => {
    trendData.value = (rsp.data.list || []).filter(item => item.brand !== "其他");
  });
};

// 线上
const initOnlineBrandChart = () => {
  let def;
  if (props.opts.tab === DateTypeCode.CUSTOM) {
    def = getOperationsMarketShareTable(
      Object.assign(
        {
          start_dt: props.opts.dateRange[0],
          end_dt: props.opts.dateRange[1],
          buy_type: "线上",
          category: category.value
        },
        onlinePage.value
      )
    );
  } else {
    def = getOperationsMarketShareTable(
      Object.assign(
        {
          start_dt: props.opts.month,
          end_dt: props.opts.month,
          buy_type: "线上",
          category: category.value
        },
        onlinePage.value
      )
    );
  }
  def.then(rsp => {
    const { page, size, total, list = [] } = rsp.data || {};
    onlinePage.value.apiPageNum = page;
    onlinePage.value.apiPageSize = size;
    onlinePage.value.total = total;
    onlineData.value = list.filter(item => item.brand !== "其他");
  });
};

// 线下
const initOfflineBrandChart = () => {
  let def;
  if (props.opts.tab === DateTypeCode.CUSTOM) {
    def = getOperationsMarketShareTable(
      Object.assign(
        {
          start_dt: props.opts.dateRange[0],
          end_dt: props.opts.dateRange[1],
          buy_type: "线下",
          category: category.value
        },
        offlinePage.value
      )
    );
  } else {
    def = getOperationsMarketShareTable(
      Object.assign(
        {
          start_dt: props.opts.month,
          end_dt: props.opts.month,
          buy_type: "线下",
          category: category.value
        },
        offlinePage.value
      )
    );
  }
  def.then(rsp => {
    const { page, size, total, list = [] } = rsp.data || {};
    offlinePage.value.apiPageNum = page;
    offlinePage.value.apiPageSize = size;
    offlinePage.value.total = total;
    offlineData.value = list.filter(item => item.brand !== "其他");
  });
};
</script>

<!-- <style lang="scss" scoped></style> -->
