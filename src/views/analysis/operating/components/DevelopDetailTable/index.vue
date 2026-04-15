<template>
  <vxe-table
    ref="tableRef"
    :data="listData"
    class="sale-table"
    max-height="500"
    :border="false"
    :row-config="{ isHover: true }"
  >
    <vxe-table-column prop="date" :title="title" align="left" fixed min-width="150">
      <template #default="{ row }">
        <span class="font-bold">{{ row.category }}</span>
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
      :title="item + '目标达成'"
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
  title: "指标",
  subtitle: "2025全年目标"
});

const emits = defineEmits<{
  (e: "update:table-data", value: User[] | []): void;
}>();

const tableRef = ref<VxeTableInstance<User>>();

const listData = useVModel(props, "tableData", emits);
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
