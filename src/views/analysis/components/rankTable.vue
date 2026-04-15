<template>
  <div class="rank-table flex-1">
    <div class="flex justify-between items-center mb-[10px]">
      <span class="text-[14px]">{{ title }}</span>
    </div>
    <vxe-table :data="tableData" max-height="500" style="width: 100%">
      <vxe-table-column field="rank_num" title="排名" min-width="80" />
      <vxe-table-column field="brand" title="产品名称" min-width="100" />
      <vxe-table-column field="sale_amt" title="销售额" align="right" min-width="100">
        <template #default="{ row }">
          <span class="color-333333 text-[14px] h-[16px]">{{ formatNum(row.sale_amt) }}</span>
        </template>
      </vxe-table-column>
      <vxe-table-column title="占有率" align="right" min-width="150">
        <template #default="{ row }">
          <div class="color-333333 text-[14px] leading-[18px]">{{ mul(row.sale_share, 100) }}%</div>
          <div
            class="flex items-center justify-end"
            :class="[row.sale_share_diff > 0 ? 'color-06C913' : 'color-d9001b']"
          >
            <span class="color-adadad">同比：</span>
            <span>{{ new Intl.NumberFormat().format(mul(row.sale_share_diff, 100)) }}%</span>
          </div>
        </template>
      </vxe-table-column>
    </vxe-table>
    <vxe-pager
      v-model:currentPage="pageOptions.apiPageNum"
      v-model:pageSize="pageOptions.apiPageSize"
      :total="page.total"
      @page-change="pageChange"
    />
  </div>
</template>

<script lang="ts" setup>
import { mul, formatNum } from "@/utils/caculate";
import { reactive } from "vue";
import { useVModel } from "@vueuse/core";

interface User {
  title?: string;
  value?: string[];
}

interface pageOpts {
  apiPageNum?: number;
  apiPageSize?: number;
  total?: number;
}

type Prop = {
  title?: string;
  tableData?: User[] | [];
  isShowLink?: boolean;
  page?: pageOpts;
};

const emits = defineEmits(["update:page", "pageChange"]);

const props = withDefaults(defineProps<Prop>(), {
  tableData: () => [],
  isShowLink: false,
  page: () => ({
    apiPageNum: 1,
    apiPageSize: 10,
    total: 0
  })
});

const pageOptions = useVModel(props, "page", emits);

const pageChange = ({ pageSize, currentPage }) => {
  pageOptions.value.apiPageNum = currentPage;
  pageOptions.value.apiPageSize = pageSize;
  emits("pageChange");
};
</script>

<style lang="scss" scoped>
.rank-table {
  .el-link {
    color: $main-color;
  }
}
</style>
