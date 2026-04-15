<script setup lang="ts">
import { ref } from "vue";
import { VxeTableInstance } from "vxe-table";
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

defineOptions({
  name: "Ytable"
});

interface User {
  [key: string]: any;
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
  m_type: "amt"
});

const tableRef = ref<VxeTableInstance<User>>();

const emits = defineEmits<{
  (e: "update:table-data", value: User[] | []): void;
}>();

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
</script>

<template>
  <vxe-table
    ref="tableRef"
    border="none"
    :tree-config="{
      transform: false,
      rowField: 'id',
      parentField: 'parentId',
      expandAll: true
    }"
    :data="listData"
    class="sale-table"
    max-height="500"
    align="left"
  >
    <vxe-table-column prop="title" title="省区" align="left" fixed min-width="200" tree-node>
      <template #default="{ row }">
        <span class="font-medium text-[#1F2329] text-[14px]">{{ row.title }}</span>
      </template>
    </vxe-table-column>
    <vxe-table-column title="全年累计同比" align="right" fixed min-width="200">
      <template #default="{}">
        <div>
          <div><span class="text-[#1F2329] text-[14px] leading-5 font-medium">10.2亿</span></div>
          <span class="text-[#F53F3F] text-xs leading-5">同比：-61.99%</span>
        </div>
      </template>
    </vxe-table-column>
    <vxe-table-column
      v-for="(item, index) in tableHeaders"
      :key="index"
      :title="item"
      align="right"
      min-width="180"
    />
  </vxe-table>
</template>

<style lang="scss" scoped>
.sale-table {
  --vxe-table-column-padding-default: 6px 6px;
  --vxe-table-row-line-height: 20px;
  --vxe-table-header-background-color: #fff;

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
    vertical-align: middle;
    color: #1f2329;
    border-bottom: 1px solid #ebeff5 !important;
  }

  :deep(.vxe-table--render-default .vxe-body--column) {
    line-height: 1.5;
  }
}
</style>
