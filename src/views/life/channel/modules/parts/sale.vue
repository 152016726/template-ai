<template>
  <ButtonTab v-model:value="filterTab" class="mb-[20px]" :source="amtourceList" />
  <div class="radio-container mb-[20px]">
    <el-radio-group v-model="radio">
      <el-radio v-for="item in radioList" :key="item.value" v-bind="item" />
    </el-radio-group>
  </div>
  <div class="flex items-center gap-[10px] mb-[20px]">
    <div v-for="(item, index) in periodList" :key="index" class="flex items-center">
      <i class="w-[8px] h-[8px] mr-[6px]" :style="{ backgroundColor: item.color }" />
      <span class="text-[12px] text-[#333]">{{ item.name }}</span>
    </div>
  </div>
  <PriceTable
    v-model:table-data="tableData"
    :table-headers="tableHeaders"
    :shareType="radio"
    :periodList="periodList"
  />
</template>

<script lang="ts" setup>
import { onMounted, ref, watch } from "vue";
import PriceTable from "../../components/priceTable.vue";
import ButtonTab from "@/views/components/buttonTab.vue";
import { getLifeCycMgmCateFilter, getLifeCycMgmDtl } from "@/api/life/cyc";

defineOptions({
  name: "AnalysisMarketingSale"
});

const props = defineProps({
  channelLvl1: {
    type: String,
    default: ""
  },
  product_cycle: {
    type: String,
    default: ""
  }
});

const tableData = ref([]);
const oList = ["天猫", "京东", "抖音", "苏宁", "经销"];
const tableHeaders = ref(oList);

const radio = ref("market_share");
const radioList = ref([
  { label: "市占", value: "market_share" },
  { label: "内占", value: "inner_share" }
]);

const periodList = ref([
  { name: "未引入", color: "#F2F2F2" },
  { name: "引入期", color: "#E7EEFF" },
  { name: "成长期", color: "#FFF2E5" },
  { name: "成熟期", color: "#E5F7E9" },
  { name: "衰退期", color: "#FEEBEB" }
]);

const filterTab = ref("");
const amtourceList = ref([]);

watch(radio, () => {
  initDataTable();
});

watch(filterTab, () => {
  initDataTable();
});

watch(
  () => props.product_cycle,
  () => {
    initDataTable();
  }
);

watch(
  () => props.channelLvl1,
  val => {
    tableHeaders.value = val === "线上" ? oList : ["乐云销", "下沉", "直营", "工程"];
    initDataTable();
  }
);

onMounted(() => {
  getLifeCycMgmCateFilter().then(res => {
    amtourceList.value = res.data.map(item => {
      return {
        label: item.category,
        value: item.category
      };
    });
    filterTab.value = amtourceList.value[0].value;
  });
});

const initDataTable = () => {
  getLifeCycMgmDtl({
    channel_lvl1: props.channelLvl1,
    category: filterTab.value,
    product_cycle: props.product_cycle
  }).then(res => {
    tableData.value = res.data;
  });
};
</script>

<style lang="scss" scoped>
.radio-container {
  display: flex;
  align-items: center;

  :deep(.el-radio) {
    --el-radio-input-height: 10px;
    --el-radio-input-width: 10px;
    --el-radio-font-size: 12px;

    height: auto;

    .el-radio__label {
      height: 14px;
      line-height: 1;
    }
  }
}
</style>
