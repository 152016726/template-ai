<template>
  <div class="bg-white rounded-lg p-5 p-t-[0px] mb-4 shadow-sm border border-[#DEE0E3]">
    <div class="flex items-center flex-wrap gap-x-[70px] ml-5">
      <incomeCard class="mb-5" />
      <incomeCard class="mb-5" />
      <incomeCard class="mb-5" />
      <incomeCard class="mb-5" />
    </div>
    <div class="flex items-center flex-wrap pb-5 ml-5">
      <div
        v-for="(item, index) in incomeTagList"
        :key="index"
        class="text-sm leading-5 py-[6px] px-5 rounded-[20px] cursor-pointer mr-2 transition-colors duration-200"
        :class="
          tagTab === item
            ? 'text-white bg-[#F53F3F]'
            : 'text-[#646A73] bg-[#F5F6F7] hover:bg-[#EBEDF0]'
        "
        @click="tagTab = item"
      >
        {{ item }}
      </div>
    </div>
    <ButtonTab v-model:value="filterTab" class="mb-5 ml-5" :source="amtourceList" />
    <div class="flex gap-[40px] pb-5 pl-5">
      <ProductChart v-model:list="brandData" :dataList="brandData" />
      <PeriodChart :opts="opts" />
    </div>
    <div class="flex items-center justify-between pb-5">
      <el-radio-group v-model="unitType">
        <el-radio v-for="item in unitList" :key="item.value" v-bind="item" />
      </el-radio-group>
      <el-button type="primary" link class="text-[#3370FF]">
        价格段-品类-渠道明细表格
        <el-icon class="el-icon--right"><ArrowRight /></el-icon>
      </el-button>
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
      title="渠道"
      subtitle="全年累计同比"
    />
  </div>
</template>

<script lang="ts" setup>
import incomeCard from "@/views/analysis/components/incomeCard.vue";
import { ref, watch, onBeforeMount, onMounted } from "vue";
import ButtonTab from "@/views/components/btnTab.vue";
import { DateTypeCode, DictOnlineCode } from "@/utils/staticData";
import ProductChart from "@/views/analysis/components/productChart.vue";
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
const incomeTagList = ref(["营收结构", "利润结构"]);

const filterTab = ref(DictOnlineCode.CATEGORY);
const amtourceList = ref([
  {
    label: "品类",
    value: DictOnlineCode.CATEGORY
  },
  {
    label: "操盘属性",
    value: DictOnlineCode.TRADING_ATTRIBUTES
  }
]);

const brandData = ref([]); // 品牌市占率

const pieData = ref([
  { rank_num: "线上", color: "#449AFF", sale_amt: 30000.25, sale_share_diff: 0.65 },
  { rank_num: "线下", color: "#72DEB3", sale_amt: 30000.25, sale_share_diff: 0.65 },
  { rank_num: "商业渠道", color: "#7585A2", sale_amt: 30000.25, sale_share_diff: 0.65 },
  { rank_num: "海外", color: "#F7C739", sale_amt: 30000.25, sale_share_diff: 0.65 },
  { rank_num: "其他", color: "#F39F6F", sale_amt: 30000.25, sale_share_diff: 0.65 }
]);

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
    // brandData.value = rsp.data || [];
    brandData.value = [
      {
        rank_num: 5,
        brand: "线上",
        color: "#449AFF",
        sale_amt: 18632.74,
        ly_sale_amt: 18522.41,
        sale_share: 0.1321,
        sale_share_diff: 0.0305
      },
      {
        rank_num: 7,
        brand: "线下",
        color: "#72DEB3",
        sale_amt: 5779.98,
        ly_sale_amt: 9286.33,
        sale_share: 0.041,
        sale_share_diff: -0.01
      },
      {
        rank_num: 11,
        brand: "商业渠道",
        color: "#7585A2",
        sale_amt: 16097.12,
        ly_sale_amt: 22611.1,
        sale_share: 0.1141,
        sale_share_diff: -0.01
      },
      {
        rank_num: 1,
        brand: "海外",
        color: "#F7C739",
        sale_amt: 9955.78,
        ly_sale_amt: 14596.02,
        sale_share: 0.0706,
        sale_share_diff: -0.0095
      },
      {
        rank_num: 2,
        brand: "其他",
        color: "#F39F6F",
        sale_amt: 31373.95,
        ly_sale_amt: 37529.17,
        sale_share: 0.2224,
        sale_share_diff: 0.0165
      }
    ];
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
:deep() {
  --vxe-table-column-padding-default: 6px 6px;
  --vxe-table-row-line-height: 20px;
  --vxe-table-header-background-color: #fff;

  .vxe-header--column {
    padding: 6px;
    font-size: 12px;
    line-height: 20px;
    color: #646a73;

    &:hover {
      background-color: #f5f7fa;
    }
  }

  .el-radio {
    height: auto;
  }

  .el-radio__input.is-checked + .el-radio__label {
    color: $main-color;
  }

  .el-radio__input.is-checked .el-radio__inner {
    background: $main-color;
    border-color: $main-color;
  }
}
</style>
