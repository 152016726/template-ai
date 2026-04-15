<template>
  <vxe-table
    ref="tableRef"
    :data="listData"
    class="sale-table"
    max-height="500"
    :row-config="{ isHover: true }"
    :tree-config="treeConfig"
  >
    <vxe-table-column prop="date" :title="title" align="left" fixed min-width="150" tree-node>
      <template #default="{ row, rowIndex, columnIndex }">
        <SummaryText :row="row" :isBold="!rowIndex && !columnIndex" />
      </template>
    </vxe-table-column>
    <vxe-table-column prop="date" :title="subtitle" align="right" fixed min-width="200">
      <template #default="{ row, rowIndex, columnIndex }">
        <ColumnText
          :typeTitle="typeTitle"
          :row="row"
          isSummary
          :isPercent="isPercent"
          :unitType="unitType"
          :isBold="!rowIndex && columnIndex === 1"
        />
      </template>
    </vxe-table-column>
    <vxe-table-column
      v-for="(item, index) in tableHeaders"
      :key="index"
      :title="item"
      align="right"
      min-width="180"
    >
      <template #default="{ row, rowIndex }">
        <ColumnText
          :typeTitle="typeTitle"
          :row="row.td_data[index]"
          :isPercent="isPercent"
          :unitType="unitType"
          :isFirstRow="rowIndex === 0 && listData.some(item => item.category === row.category)"
        />
      </template>
    </vxe-table-column>
  </vxe-table>
</template>

<script lang="ts" setup>
import { ref } from "vue";
import { VxeTablePropTypes, VxeTableInstance } from "vxe-table";
import ColumnText from "./columnText.vue";
import SummaryText from "./summaryText.vue";
import {
  getOnlineSaleDetailTableModelDay,
  getOnlineSaleDetailTableModelWeek,
  getOnlineSaleDetailTableModelCustom,
  getOnlineSaleDetailTableModelMonth
} from "@/api/sales/online";
import { useVModel } from "@vueuse/core";
import { DateTypeCode } from "@/utils/staticData";
import { useMessage } from "@/hooks/useMessage";
const { createNotification } = useMessage();

interface User {
  id: number;
  date: string;
  name: string;
  address: string;
  hasChildren?: boolean;
  children?: User[];
}

type Prop = {
  tableData?: User[] | [];
  tableHeaders?: string[] | [];
  typeTitle?: string;
  isPercent?: boolean;
  opts?: {
    tab: string;
    month: string;
    dateRange: string[];
  };
  dataType?: string;
  tab?: string;
  channel?: string;
  unitType?: string;
  m_type?: string;
  title?: string;
  subtitle?: string;
};

const props = withDefaults(defineProps<Prop>(), {
  tableData: () => [],
  tableHeaders: () => [],
  typeTitle: () => "",
  isPercent: () => false,
  opts: () => ({
    tab: "month",
    month: "",
    dateRange: []
  }),
  dataType: () => "",
  unitType: "万",
  m_type: "amt",
  title: "渠道",
  subtitle: "全年累计同比"
});

const emits = defineEmits<{
  (e: "update:table-data", value: User[] | []): void;
}>();

const tableRef = ref<VxeTableInstance<User>>();

const listData = useVModel(props, "tableData", emits);

const fetchData = async row => {
  let def;
  const opts = {
    data_tab: props.tab,
    data_channel: props.channel,
    category: row.optCategory,
    data_type: props.dataType,
    dim_type: props.tab,
    measure_type: props.m_type,
    next_child: row.next_child
  };
  if (props.opts.tab === DateTypeCode.DAY) {
    def = getOnlineSaleDetailTableModelDay({
      ...opts
    });
  } else if (props.opts.tab === DateTypeCode.WEEK) {
    def = getOnlineSaleDetailTableModelWeek({
      ...opts
    });
  } else if (props.opts.tab === DateTypeCode.MONTH) {
    def = getOnlineSaleDetailTableModelMonth({
      ...opts,
      year_month: props.opts.month
    });
  } else if (props.opts.tab === DateTypeCode.CUSTOM) {
    def = getOnlineSaleDetailTableModelCustom({
      ...opts,
      start_dt: props.opts.dateRange[0],
      end_dt: props.opts.dateRange[1]
    });
  }
  return new Promise(resolve => {
    def.then(res => {
      const { list } = res.data;
      const result = (list || []).filter(item => {
        item.optCategory = row.optCategory + "@" + item.category;
        return item.td_data.some(val => val.sale_amt > 0);
      });
      if (result.length === 0) {
        const op = row.optCategory.split("@");
        console.log("op------", op);
        op.reduce((acc, cur, index, arr) => {
          console.log("acc-----", acc);
          if (acc) {
            const idx = acc.children.findIndex(item => item.category === cur);
            const res = acc.children[idx];
            if (index === arr.length - 1) {
              res.bool_child = 0;
              createNotification({
                type: "warning",
                message: res.category + "暂无下级分类"
              });
            }
            return res;
          } else {
            const idx = listData.value.findIndex(item => item.category === cur);
            return listData.value[idx];
          }
        }, null);
      }
      resolve(result);
    });
  });
};

const treeConfig = ref<VxeTablePropTypes.TreeConfig<User>>({
  iconOpen: "vxe-icon-arrow-right rotate90",
  iconClose: "vxe-icon-arrow-right",
  childrenField: "children",
  hasChildField: "bool_child",
  parentField: "category",
  lazy: true,
  loadMethod({ row }) {
    return fetchData(row) as Promise<any[]>;
  }
});
</script>

<style lang="scss" scoped>
.sale-table {
  border-radius: 0;

  :deep() {
    // --vxe-table-column-padding-default: 24px 0 17px 0;

    .vxe-cell--tree-node {
      &.is--active {
        padding-left: 0 !important;
      }
    }

    [class*="vxe-icon-"] {
      font-size: 12px;
    }

    .vxe-tree--btn-wrapper {
      width: 12px;
      height: 12px;
    }
  }
}
</style>
