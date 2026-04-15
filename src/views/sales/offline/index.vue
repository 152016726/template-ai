<template>
  <div class="px-[16px] py-[12px] mb-[12px]">
    <HeaderColumn
      v-model:tab="onlineSalePage.tab"
      v-model:month="onlineSalePage.month"
      v-model:dateRange="onlineSalePage.dateRange"
      class="mb-[12px]"
    >
      <div class="w-full flex justify-end">
        <ButtonTab v-model:value="dimension" class="mr-[20px]" :source="amtourceList" />
      </div>
    </HeaderColumn>
    <el-scrollbar class="content-scroll">
      <Top :keyDict="keyDict" :opts="onlineSalePage" />
      <Content :keyDict="keyDict" :opts="onlineSalePage" />
    </el-scrollbar>
  </div>
</template>
<script lang="ts" setup>
import { reactive, ref } from "vue";
import Top from "./modules/top.vue";
import Content from "./modules/content.vue";
import HeaderColumn from "@/components/HeaderColumn";
import { getCurrentMonth, getPreDayMonthFirstDay, getPreDay } from "@/utils/tools/validate";
import { getKeyDict } from "@/api/dict";
import { type KeyDictRes } from "@/api/dict";
import { DictCode, DateTypeCode, DictOfflineType } from "@/utils/staticData";
import ButtonTab from "@/views/components/buttonTab.vue";
import { useSaleStore } from "@/store/modules/sale";
import { storeToRefs } from "pinia";

defineOptions({
  name: "SaleOfflineDashboard"
});

const onlineSalePage = reactive({
  tab: DateTypeCode.MONTH,
  month: getCurrentMonth(),
  dateRange: [getPreDayMonthFirstDay(), getPreDay()]
});

const keyDict = ref<KeyDictRes[]>([]);
getKeyDict({ type: DictCode.CHANNEL }).then(res => {
  keyDict.value = res.data || [];
});

const saleStore = useSaleStore();
const { dimension } = storeToRefs(saleStore);
const amtourceList = ref([
  {
    label: "提货",
    value: DictOfflineType.CHANNEL
  },
  {
    label: "零售",
    value: DictOfflineType.CATEGORY
  }
]);
</script>
<style lang="scss" scoped>
.content-scroll {
  height: calc(100vh - 165px);
}
</style>
