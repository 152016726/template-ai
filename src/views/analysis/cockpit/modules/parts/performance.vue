<template>
  <ButtonTab v-model:value="filterTab" class="mb-[32px]" :source="amtourceList" />
  <SearchForm v-model:form="form" />
  <div class="flex w-full gap-[40px]">
    <SaleBar
      :title="`渠道${SALE_DATE_TYPE.find(item => item.value === opts.tab)?.label}销售达成`"
      :dataList="dataList"
      @handleClick="handleClick"
    />
    <Trend
      :channel="currentChannel"
      :channelText="dataList.find(item => item.dict_key === currentChannel)?.title"
      :opts="opts"
    />
  </div>
  <div class="flex gap-[20px] justify-around pt-[20px]">
    <RankTable :tableData="tableData" title="本日销售红榜" isShowLink />
    <RankTable :tableData="tableData" title="本日销售黑榜" />
    <RankTable :tableData="tableData" title="本日退货黑榜" />
  </div>
</template>

<script lang="ts" setup>
import { ref } from "vue";
import ButtonTab from "@/views/components/buttonTab.vue";
import RankTable from "@/views/analysis/components/rankTable.vue";
import SearchForm from "./components/searchForm.vue";
import { SALE_DATE_TYPE } from "@/utils/staticData";
import Trend from "./components/trend/index.vue";
import SaleBar from "@/views/components/saleBar.vue";

type Prop = {
  opts?: {
    tab: string;
    month: string;
    dateRange: string[];
  };
};

const props = defineProps<Prop>();

const dataList = ref([]);

const filterTab = ref("channel");
const amtourceList = ref([
  { label: "渠道", value: "channel" },
  { label: "产品线", value: "category" },
  { label: "品类", value: "category" },
  { label: "操盘属性", value: "category" },
  { label: "价格段", value: "category" }
]);

const tableData = ref([]);

const form = ref({
  channel: ""
});
const currentChannel = ref("");

const handleClick = (item: { title?: string; dict_key?: string }) => {
  currentChannel.value = item.dict_key;
};
</script>

<!-- <style lang="scss" scoped></style> -->
