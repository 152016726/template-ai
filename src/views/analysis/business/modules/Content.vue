<template>
  <div class="bg-[#fff] pl-[20px] pr-[20px] pb-[60px]">
    <div class="flex items-center flex-wrap gap-[70px] pb-[55px] ml-[20px]">
      <incomeCard />
      <incomeCard />
      <incomeCard />
      <incomeCard />
      <incomeCard />
    </div>
    <div class="flex items-center flex-wrap pb-[28px] ml-[20px]">
      <div
        v-for="(item, index) in incomeTagList"
        :key="index"
        class="text-[14px] text-[#383838] leading-[20px] py-[7px] px-[21px] rounded-[20px] cursor-pointer"
        :class="{ incomeActive: tagTab === item }"
        @click="tagTab = item"
      >
        {{ item }}
      </div>
    </div>
    <ButtonTab v-model:value="filterTab" class="mb-[35px] ml-[20px]" :source="amtourceList" />
    <div class="pb-[60px] ml-[20px]">
      <CircleChart :dataList="brandData" />
    </div>
    <el-radio-group v-model="unitType">
      <el-radio v-for="item in unitList" :key="item.value" v-bind="item" />
    </el-radio-group>
    <div class="flex items-center justify-between pb-[20px]">
      <el-radio-group v-model="saleType">
        <el-radio v-for="item in saleList" :key="item.value" v-bind="item" />
      </el-radio-group>
      <el-button type="text">渠道-品类-价格段明细表格></el-button>
    </div>
    <IncomeTable
      v-model:table-data="tableData"
      :isPercent="radio !== 'budget'"
      :table-headers="tableHeaders"
      :typeTitle="RadioType[radio]"
      :opts="opts"
      :dataType="radio"
      :tab="filterTab"
      :channel="card"
      :unitType="unitType"
      m_type="amt"
    />
  </div>
</template>

<script lang="ts" setup>
import incomeCard from "@/views/analysis/components/incomeCard.vue";
import { ref, watch, onBeforeMount, onMounted } from "vue";
import ButtonTab from "@/views/components/buttonTab.vue";
import { DateTypeCode, DictOnlineCode } from "@/utils/staticData";
import CircleChart from "@/views/analysis/components/circleChart.vue";
import PeriodChart from "@/views/analysis/components/periodChart.vue";
import IncomeTable from "@/views/analysis/components/incomeTable/index.vue";
import { getOperationsMarketShare } from "@/api/analysis/marketing";
import {
  getOnlineSaleDetailTableDay,
  getOnlineSaleDetailTableWeek,
  getOnlineSaleDetailTableMonth,
  getOnlineSaleDetailTableCustom,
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

const tagTab = ref("营收结构");
const incomeTagList = ref(["营收结构", "利润结构", "费用投资", "现金流量"]);

const filterTab = ref(DictOnlineCode.CHANNEL);
const amtourceList = ref([
  {
    label: "渠道",
    value: DictOnlineCode.CHANNEL
  },
  {
    label: "品类",
    value: DictOnlineCode.CATEGORY
  },
  {
    label: "价格段",
    value: DictOnlineCode.PRICE_PERIOD
  },
  {
    label: "操盘属性",
    value: DictOnlineCode.TRADING_ATTRIBUTES
  },
  {
    label: "经营单元",
    value: DictOnlineCode.OPERATING_UNIT
  }
]);

const brandData = ref([]); // 品牌市占率

const unitType = ref("万");
const unitList = ref([
  {
    label: "同比",
    value: "万",
    key: "amt"
  },
  {
    label: "占比",
    value: "台",
    key: "cnt"
  }
]);

const saleType = ref("万");
const saleList = ref([
  {
    label: "销售额",
    value: "万",
    key: "amt"
  },
  {
    label: "利润",
    value: "台",
    key: "cnt"
  },
  {
    label: "毛利润",
    value: "1",
    key: "cnt1"
  },
  {
    label: "现金流",
    value: "2",
    key: "cnt2"
  },
  {
    label: "费用",
    value: "3",
    key: "cnt3"
  }
]);

watch(
  () => props.opts,
  () => {
    initData();
  },
  { deep: true }
);

onBeforeMount(() => {
  initData();
});

const initData = () => {
  initBrandChart();
};

// 品牌市占率趋势
const initBrandChart = () => {
  let def;
  if (props.opts.tab === DateTypeCode.CUSTOM) {
    def = getOperationsMarketShare({
      start_dt: props.opts.dateRange[0],
      end_dt: props.opts.dateRange[1],
      category: "燃热"
    });
  } else {
    def = getOperationsMarketShare({
      start_dt: props.opts.month,
      end_dt: props.opts.month,
      category: "燃热"
    });
  }
  def.then(rsp => {
    brandData.value = rsp.data || [];
  });
};

const tableData = ref([]);

const tableHeaders = ref([]);

const radio = ref("budget");
const card = ref("");
enum RadioType {
  budget = "目标",
  yoy = "同比",
  proportion = "占比"
}

// 初始化table的展示数据
const initDataTable = () => {
  let def;
  const opts = {
    category: "",
    data_tab: filterTab.value,
    data_channel: card.value,
    data_type: radio.value,
    measure_type: "amt"
  };
  if (filterTab.value === amtourceList.value[1].value) {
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
  } else {
    if (props.opts.tab === DateTypeCode.DAY) {
      def = getOnlineSaleDetailTableDay({
        ...opts
      });
    } else if (props.opts.tab === DateTypeCode.WEEK) {
      def = getOnlineSaleDetailTableWeek({
        ...opts
      });
    } else if (props.opts.tab === DateTypeCode.MONTH) {
      def = getOnlineSaleDetailTableMonth({
        ...opts,
        year_month: props.opts.month
      });
    } else if (props.opts.tab === DateTypeCode.CUSTOM) {
      def = getOnlineSaleDetailTableCustom({
        ...opts,
        start_dt: props.opts.dateRange[0],
        end_dt: props.opts.dateRange[1]
      });
    }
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

onMounted(() => {
  initDataTable();
});
</script>

<style lang="scss" scoped>
.incomeActive {
  color: #fff;
  background-color: #d9001b;
}
</style>
