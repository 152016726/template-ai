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
  name: "Quality"
});

interface User {}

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
  <vxe-table ref="tableRef" :data="listData" border="none" class="sale-table" max-height="500">
    <vxe-table-column prop="title" title="指标" align="left" fixed min-width="200">
      <template #default="{ row }">
        <span class="font-bold text-[#333] text-[14px]">{{ row.title }}</span>
      </template>
    </vxe-table-column>
    <vxe-table-column title="2025年全年目标" align="right" fixed min-width="200">
      <template #default="{}">
        <div>
          <div><span class="text-[#000] text-[12px] leading-[18px]">95</span></div>
          <span class="text-[#D43030] text-[12px] leading-[18px]">达成：105(-10)</span>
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
  :deep(.vxe-header--column) {
    font-size: 12px;
    line-height: 20px;
    color: #646a73;
    background-color: #fff;

    &:hover {
      background-color: #f5f7fa;
    }
  }
}
</style>
