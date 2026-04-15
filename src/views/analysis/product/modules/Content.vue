<template>
  <div class="bg-white rounded-lg p-5 pt-0 mb-[24px] shadow-sm border border-[#DEE0E3]">
    <div class="flex items-center flex-wrap gap-x-[70px] ml-2">
      <incomeCard class="mb-[24px]" />
      <incomeCard class="mb-[24px]" />
      <incomeCard class="mb-[24px]" />
      <incomeCard class="mb-[24px]" />
    </div>
    <div class="flex items-center flex-wrap pb-[15px] ml-[-5px]">
      <div
        v-for="(item, index) in incomeTagList"
        :key="index"
        class="text-[12px] leading-none py-[8px] px-4.5 rounded-[20px] cursor-pointer mr-2 transition-colors duration-200"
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
    <ButtonTab v-model:value="filterTab" class="mb-5 ml-2" :source="amtourceList" />
    <div class="flex gap-[40px] pb-5 ml-2">
      <ProductChart :dataList="brandData" />
      <PeriodChart :opts="opts" />
    </div>
    <div class="flex items-center justify-between pb-5 ml-2">
      <el-radio-group v-model="unitType">
        <el-radio v-for="item in unitList" :key="item.value" v-bind="item" />
      </el-radio-group>
      <el-button type="primary" link class="text-[#3370FF]">
        品类-渠道-价格段明细表格
        <el-icon class="el-icon--right"><ArrowRight /></el-icon>
      </el-button>
    </div>
    <IncomeTable
      v-model:table-data="tableData"
      class="ml-2"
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
const incomeTagList = ref(["营收结构", "利润结构", "费用投资", "现金流量"]);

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
  initDataTable();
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
