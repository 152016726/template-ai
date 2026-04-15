<template>
  <vxe-table
    ref="tableRef"
    :data="listData"
    class="sale-table"
    max-height="500"
    border="none"
    c
    :scroll-y="{ enabled: false }"
    :span-method="mergeRowMethod"
  >
    <vxe-table-column field="price_segment" title="价格段" min-width="60" />
    <vxe-table-column field="series" title="SPU" align="center" min-width="60" />
    <vxe-table-column
      v-for="(item, index) in tableHeaders"
      :key="index"
      :title="item"
      align="center"
      min-width="120"
    >
      <template #header="{ column }">
        <div class="flex items-center">
          <i :class="['i-svg:' + filterIcon(column.title), 'text-[12px] mr-[4px]']" />
          <span>{{ column.title }}</span>
        </div>
      </template>
      <template #default="{ row }">
        <div class="flex flex-col items-start" :style="{ backgroundColor: getBg(item) }">
          <span class="text-[12px] flex">
            <span
              class="inline-flex text-[#adadad]"
              :class="[shareType === 'market_share' ? 'min-w-[70px]' : 'min-w-[60px]']"
            >
              {{ shareType === "market_share" ? "销售额" : "销额占比" }}：
            </span>
            <span :class="[row[getOpt1(item)] > 0 ? 'color-06C913' : 'color-d9001b']">
              {{ formatColumnNum(row[getOpt1(item)], "%") }}
            </span>
          </span>
          <span class="text-[12px] flex">
            <span
              class="inline-flex text-[#adadad]"
              :class="[shareType === 'market_share' ? 'min-w-[70px]' : 'min-w-[60px]']"
            >
              毛利率：
            </span>
            <span :class="[row[getOpt2(item)] > 0 ? 'color-06C913' : 'color-d9001b']">
              {{ formatColumnNum(row[getOpt2(item)], "%") }}
            </span>
          </span>
        </div>
      </template>
    </vxe-table-column>
  </vxe-table>
</template>

<script lang="ts" setup>
import { ref } from "vue";
import { VxeTablePropTypes, VxeTableInstance } from "vxe-table";
import { useVModel } from "@vueuse/core";
import { useMessage } from "@/hooks/useMessage";
import { formatColumnNum } from "@/utils/caculate";
const { createNotification } = useMessage();

interface column {
  report_month: string;
  report_month_str: string;
  channel_lvl1: string;
  channel_sub: string;
  category: string;
  series: string;
  product_cycle: string;
  sale_amt: number;
  profit_rate: number;
  sale_amt_ly: number;
  price_segment: string;
  tot_sale_amt: number;
  sale_amt_yoy: number;
  sale_amt_propertion: number;
  dw_update_time: string;
}

type Prop = {
  tableData?: column[] | [];
  tableHeaders?: string[] | [];
  shareType?: string; // market_share 销售增长率，sale_amt_propertion 销额占比
  periodList?: any[] | [];
};

const props = withDefaults(defineProps<Prop>(), {
  tableData: () => [],
  tableHeaders: () => [],
  shareType: "market_share",
  periodList: () => []
});

const emits = defineEmits<{
  (e: "update:table-data", value: column[] | []): void;
}>();

const listData = useVModel(props, "tableData", emits);

// 通用行合并函数（将相同多列数据合并为一行）
const mergeRowMethod: VxeTablePropTypes.SpanMethod<column> = ({
  row,
  _rowIndex,
  column,
  visibleData
}) => {
  const fields = ["price_segment"];
  // 兼容 vxe-table 的 field 和 element-ui 风格的 property
  const field = column.field;
  if (field && fields.includes(field)) {
    const cellValue = row[field];
    const prevRow = visibleData[_rowIndex - 1];
    let nextRow = visibleData[_rowIndex + 1];
    if (prevRow && prevRow[field] === cellValue) {
      return { rowspan: 0, colspan: 0 };
    } else {
      let countRowspan = 1;
      while (nextRow && nextRow[field] === cellValue) {
        nextRow = visibleData[_rowIndex + ++countRowspan];
      }
      if (countRowspan > 1) {
        return { rowspan: countRowspan, colspan: 1 };
      }
    }
  }
};

const filterIcon = val => {
  switch (val) {
    case "天猫":
      return "tmall";
    case "京东":
      return "jd";
    case "抖音":
      return "douyin";
    case "苏宁":
      return "suning";
    default:
      return "";
  }
};

const getOpt1 = val => {
  if (props.shareType === "market_share") {
    //  销售额
    switch (val) {
      case "天猫":
        return "tm_sale_amt";
      case "京东":
        return "jd_sale_amt";
      case "抖音":
        return "dy_sale_amt";
      case "苏宁":
        return "pdd_sale_amt";
      case "经销":
        return "jx_sale_amt";
      case "乐云销":
        return "lyx_sale_amt";
      case "下沉":
        return "xc_sale_amt";
      case "直营":
        return "zy_sale_amt";
      case "工程":
        return "gc_sale_amt";
    }
  } else {
    // 销额占比
    switch (val) {
      case "天猫":
        return "tm_sale_amt_propertion";
      case "京东":
        return "jd_sale_amt_propertion";
      case "抖音":
        return "dy_sale_amt_propertion";
      case "苏宁":
        return "pdd_sale_amt_propertion";
      case "经销":
        return "jx_sale_amt_propertion";
      case "乐云销":
        return "lyx_sale_amt_propertion";
      case "下沉":
        return "xc_sale_amt_propertion";
      case "直营":
        return "zy_sale_amt_propertion";
      case "工程":
        return "gc_sale_amt_propertion";
    }
  }
};

const getOpt2 = val => {
  // 利润率
  switch (val) {
    case "天猫":
      return "tm_profit_rate";
    case "京东":
      return "jd_profit_rate";
    case "抖音":
      return "dy_profit_rate";
    case "苏宁":
      return "pdd_profit_rate";
    case "经销":
      return "jx_profit_rate";
    case "乐云销":
      return "lyx_profit_rate";
    case "下沉":
      return "xc_profit_rate";
    case "直营":
      return "zy_profit_rate";
    case "工程":
      return "gc_profit_rate";
  }
};

const getBg = val => {
  return props.periodList.find(val => val.name === val)?.color;
  switch (val) {
    case "天猫":
      return "tm_sale_amt_yoy";
    case "京东":
      return "jd_sale_amt_yoy";
    case "抖音":
      return "dy_sale_amt_yoy";
    case "苏宁":
      return "pdd_sale_amt_yoy";
    case "经销":
      return "jx_sale_amt_yoy";
    case "乐云销":
      return "lyx_sale_amt_yoy";
    case "下沉":
      return "xc_sale_amt_yoy";
    case "直营":
      return "zy_sale_amt_yoy";
    case "工程":
      return "gc_sale_amt_yoy";
  }
};
</script>

<style lang="scss" scoped>
.sale-table {
  --vxe-table-column-padding-default: 6px 6px;
  --vxe-table-row-line-height: 20px;
  --vxe-table-header-background-color: #fff;

  border-radius: 0;

  :deep(.vxe-header--column) {
    font-size: 12px;
    font-weight: 500;
    color: #646a73;
    border-bottom: 1px solid #dee0e3 !important;

    &:hover {
      background-color: #f5f7fa;
    }
  }

  :deep(.vxe-body--column) {
    font-size: 14px;
    color: #1f2329;
    border-bottom: 1px solid #ebeff5 !important;
  }

  :deep(.vxe-table--render-default .vxe-body--column) {
    line-height: 1.5;
  }

  :deep() {
    .vxe-cell--tree-node {
      &.is--active {
        padding-left: 0 !important;
      }
    }
  }
}
</style>
