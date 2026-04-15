<template>
  <div class="bg-[#fff] px-[24px] pb-[18px] min-h-[500px]">
    <el-tabs v-model="activeName" class="demo-tabs" @tab-click="handleClick">
      <el-tab-pane
        v-for="item in tabList"
        :key="item.label"
        :label="item.label"
        :name="item.name"
        :disabled="!['sale', 'market'].includes(item.name)"
      >
        <Sale v-if="activeName === 'sale' && item.name === 'sale'" :opts="opts" />
        <Market v-if="activeName === 'market' && item.name === 'market'" :opts="opts" />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script lang="ts" setup>
import { ref } from "vue";
import { type TabsPaneContext } from "element-plus";
import Sale from "./parts/sale.vue";
import Market from "./parts/market.vue";

defineOptions({
  name: "AnalysisMarketingContent"
});

type Prop = {
  opts?: {
    tab: string;
    month: string;
    dateRange: string[];
  };
};

const props = defineProps<Prop>();

const activeName = ref("sale");
const tabList = ref([
  { label: "销售", name: "sale" },
  { label: "市场", name: "market" },
  { label: "营销", name: "marketing" },
  { label: "品牌", name: "brand" },
  { label: "用户服务", name: "userService" },
  { label: "售后", name: "afterSale" },
  { label: "用户", name: "user" },
  { label: "费用", name: "fee" }
]);

const handleClick = (tab: TabsPaneContext) => {
  activeName.value = tab.props.name as string;
};
</script>

<style lang="scss" scoped>
:deep(.el-tabs__nav-wrap) {
  &::after {
    display: none;
  }
}
</style>
