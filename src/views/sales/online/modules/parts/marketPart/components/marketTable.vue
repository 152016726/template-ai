<template>
  <div class="flex-1 flex flex-col">
    <p class="color-333333 text-[12px] leading-[18px] mt-[20px] mb-[20px]">价格带市场占比</p>
    <div class="w-full">
      <vxe-table :data="tableData" max-height="500" :tree-config="treeConfig">
        <vxe-table-column field="title" title="品牌" min-width="150" tree-node />
        <vxe-table-column
          v-for="(item, index) in tableHeaders"
          :key="index"
          :title="item"
          align="right"
          min-width="150"
        >
          <template #default="{ row }">{{ mul(row.value[index], 100) }}%</template>
        </vxe-table-column>
      </vxe-table>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from "vue";
import { VxeTablePropTypes } from "vxe-table";
import { mul } from "@/utils/caculate";

interface User {
  title?: string;
  value?: string[];
  children?: User[];
}

const treeConfig = ref<VxeTablePropTypes.TreeConfig<User>>({
  // transform: true,
  iconOpen: "vxe-icon-square-minus",
  iconClose: "vxe-icon-square-plus",
  childrenField: "children"
});

type Prop = {
  tableData?: User[] | [];
  tableHeaders?: string[] | [];
};

withDefaults(defineProps<Prop>(), {
  tableData: () => [],
  tableHeaders: () => []
});
</script>

<!-- <style lang="scss" scoped></style> -->
