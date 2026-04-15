<template>
  <ButtonTab v-model:value="filterTab" class="mb-[32px]" :source="amtourceList" />
  <div class="flex gap-[12px]">
    <div>
      <Strategy />
      <GMV />
    </div>
    <div class="gap" />
    <div class="flex-1">
      <Sales />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, watch } from "vue";
import ButtonTab from "@/views/components/buttonTab.vue";
import { getKeyDict } from "@/api/dict";
import Sales from "./components/sales.vue";
import GMV from "./components/GMV.vue";
import Strategy from "./components/strategy.vue";

defineOptions({
  name: "AnalysisMarketingSale"
});

type Prop = {
  opts: {
    tab: string;
    month: string;
    dateRange: string[];
  };
};

const props = defineProps<Prop>();

const filterTab = ref("channel");
const amtourceList = ref([
  { label: "全部", value: "channel" },
  { label: "电热", value: "heater" },
  { label: "燃热", value: "burner" },
  { label: "烟机", value: "smoke" },
  { label: "炊具", value: "cook" },
  { label: "嵌入式", value: "embedded" },
  { label: "净水器", value: "purifier" },
  { label: "壁挂炉", value: "boiler" },
  { label: "集成灶", value: "integrated" }
]);

const channelDictList = ref([]);
const categoryDictList = ref([]);

watch(filterTab, (val: string) => {
  switch (val) {
    case amtourceList.value[0].value:
      if (channelDictList.value.length === 0) {
        getKeyDict({ type: amtourceList.value[0].value }).then(async res => {
          channelDictList.value = res.data || [];
          // channelList.value = await initSourceDataList(channelDictList.value);
        });
      }
      break;
    case amtourceList.value[1].value:
      if (categoryDictList.value.length === 0) {
        getKeyDict({ type: amtourceList.value[1].value }).then(async res => {
          categoryDictList.value = res.data || [];
          // categoryList.value = await initSourceDataList(categoryDictList.value);
        });
      }
      break;
  }

  initDataTable();
});

const initDataTable = () => {
  // console.log("initDataTable");
};
</script>

<!-- <style lang="scss" scoped></style> -->
