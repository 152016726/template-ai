<script setup lang="ts">
import { ref } from "vue";
import { DictOnlineCode } from "@/utils/staticData";
import ButtonTab from "@/views/components/buttonTab.vue";
import StoreCount from "../../components/StoreCount.vue";
import ChannelAnalysis from "../../components/ChannelAnalysis.vue";
import Ytable from "../../components/Ytable.vue";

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

const activeCategory = ref("销售额");
const tableData = ref([
  { id: "1", title: "总营收" },
  {
    id: "2",
    title: "广东省区",
    children: [
      { id: "2-1", title: "S级" },
      { id: "2-2", title: "A级" },
      { id: "2-3", title: "B级" },
      { id: "2-4", title: "C级" }
    ]
  },
  { id: "3", title: "江西省区" },
  { id: "4", title: "湖南省区" },
  { id: "5", title: "湖北省区" }
]);

const tableHeaders = ref([
  "11月同比",
  "10月同比",
  "9月同比",
  "8月同比",
  "7月同比",
  "6月同比",
  "5月同比",
  "4月同比",
  "3月同比",
  "2月同比",
  "1月同比"
]);
</script>

<template>
  <div class="channel-operations">
    <ButtonTab v-model:value="filterTab" :source="amtourceList" />
    <StoreCount />
    <ChannelAnalysis />
    <div class="flex justify-between items-center pb-3">
      <el-radio-group v-model="activeCategory">
        <el-radio label="销售额" value="销售额" />
        <el-radio label="毛利率" value="毛利率" />
        <el-radio label="均价" value="均价" />
        <el-radio label="店效" value="店效" />
        <el-radio label="库存" value="库存" />
      </el-radio-group>
      <el-button type="primary" link class="text-[#3370FF]">省区-渠道-品类明细表格</el-button>
    </div>
    <Ytable
      :table-data="tableData"
      :table-headers="tableHeaders"
      class="border border-[#DEE0E3] rounded-lg overflow-hidden"
    />
  </div>
</template>

<!-- <style lang="scss" scoped></style> -->
