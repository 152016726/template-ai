<template>
  <div class="content flex bg-[#fff] px-[18px] py-[18px] gap-[7px]">
    <el-scrollbar
      class="h-[100%] border border-[#f5f5f5] border-solid py-[18px] px-[18px] pr-[78px]"
    >
      <TreeContanier v-model:current="current" />
    </el-scrollbar>
    <div class="flex-1 h-[100%] border border-[#f5f5f5] border-solid py-[18px] px-[18px]">
      <TreeContent :options="current" />
    </div>
  </div>
</template>

<script setup lang="ts">
import TreeContanier from "./tree-contanier.vue";
import TreeContent from "./tree-content.vue";
import { ref } from "vue";
const current = ref({
  label: "线上销售额",
  period: "T+1",
  origin: "线上渠道（天猫商家平台、京东商智、苏宁数据易道、聚水潭、CRM）",
  des: "周期内线上渠道出库金额，对应财务口径的含税销售金额",
  ranges: [
    "1、计算公式：销售额=∑线上渠道含税销售金额",
    "2、取数范围：\n" + "①线上渠道：线上自营（天猫、京东、苏宁）、线上经销（B2B、B2C）、抖音",
    "3、时间筛选：不同渠道取不同时间判断（付款时间/发货时间/开票时间）"
  ],
  dataOwner: "翟化曼",
  bussinessOwner: "李承泽",
  operationsOwner: "韦佩妍"
});
</script>

<style scoped lang="scss">
.content {
  height: calc(100vh - 194px);
}
</style>
