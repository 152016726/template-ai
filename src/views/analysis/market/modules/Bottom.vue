<script setup lang="ts">
import { ref } from "vue";
import { type KeyDictRes } from "@/api/dict";
import TabMenu from "@/views/analysis/components/TabMenu.vue";
import ProductOperations from "./parts/ProductOperations.vue";
import ChannelOperations from "./parts/ChannelOperations.vue";

type Prop = {
  opts?: {
    tab: string;
    month: string;
    dateRange: string[];
  };
  keyDict?: KeyDictRes[];
};

const props = defineProps<Prop>();

const activeName = ref("ProductOperations");
const tabList = ref([
  {
    label: "产品操盘",
    name: "ProductOperations"
  },
  {
    label: "渠道运营",
    name: "ChannelOperations"
  },
  {
    label: "服务效率",
    name: "ServiceEfficiency"
  },
  {
    label: "零售活动",
    name: "RetailActivities"
  }
]);

const handleClick = (tab: any) => {
  console.log(tab);
};
</script>

<template>
  <div class="bg-white rounded-lg p-5 shadow-sm border border-[#DEE0E3]">
    <TabMenu
      v-model="activeName"
      class="mb-5"
      :tabs="tabList"
      :disableItems="['ServiceEfficiency', 'RetailActivities']"
      @change="handleClick"
    />
    <div class="pl-2">
      <ProductOperations v-if="activeName === 'ProductOperations'" />
      <ChannelOperations v-if="activeName === 'ChannelOperations'" />
      <!-- <ServiceEfficiency v-if="activeName === 'ServiceEfficiency'" />
      <RetailActivities v-if="activeName === 'RetailActivities'" /> -->
    </div>
  </div>
</template>

<style lang="scss" scoped>
:deep(.tab-menu) {
  padding-top: 0;
}
</style>
