<script setup lang="ts">
import { ref } from "vue";
import { DictOnlineCode } from "@/utils/staticData";
import ButtonTab from "@/views/components/btnTab.vue";
import CycleTable from "../../components/CycleTable.vue";

const filterTab = ref(DictOnlineCode.CHANNEL);
const amtourceList = ref([
  {
    label: "全部",
    value: DictOnlineCode.CHANNEL
  },
  {
    label: "燃热",
    value: DictOnlineCode.CATEGORY
  },
  {
    label: "烟机",
    value: DictOnlineCode.PRICE_PERIOD
  },
  {
    label: "电热",
    value: DictOnlineCode.TRADING_ATTRIBUTES
  }
]);
const activeCategory = ref("战略品相");
</script>

<template>
  <div class="product-operations">
    <ButtonTab v-model:value="filterTab" class="mb-6" :source="amtourceList" />
    <div class="flex items-center justify-between mb-4">
      <el-radio-group v-model="activeCategory">
        <el-radio label="战略品相" value="战略品相">战略品相</el-radio>
        <el-radio label="重点操盘型号" value="重点操盘型号">重点操盘型号</el-radio>
        <el-radio label="价格段" value="价格段">价格段</el-radio>
      </el-radio-group>
      <div class="text-[#3370FF] text-xs cursor-pointer hover:text-[#285AC8] flex items-center">
        数据明细
        <el-icon class="ml-1"><ArrowRight /></el-icon>
      </div>
    </div>

    <CycleTable />
  </div>
</template>

<style lang="scss" scoped>
:deep(.el-radio__input.is-checked + .el-radio__label) {
  color: $main-color;
}

:deep(.el-radio__input.is-checked .el-radio__inner) {
  background: $main-color;
  border-color: $main-color;
}
</style>
