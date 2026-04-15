<template>
  <div class="bg-[#fff] px-[24px] pb-[18px] min-h-[500px]">
    <el-tabs v-model="activeName" class="demo-tabs" @tab-click="handleClick">
      <el-tab-pane
        v-for="item in tabList"
        :key="item.label"
        :label="item.label"
        :name="item.name"
        :disabled="!['performance', 'product'].includes(item.name)"
      >
        <Performance
          v-if="activeName === 'performance' && item.name === 'performance'"
          :opts="opts"
        />
        <Product v-if="activeName === 'product' && item.name === 'product'" :opts="opts" />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script lang="ts" setup>
import { ref } from "vue";
import { type TabsPaneContext } from "element-plus";
import Performance from "./parts/performance.vue";
import Product from "./parts/product.vue";

defineOptions({
  name: "AnalysisCockpitContent"
});

type Prop = {
  opts?: {
    tab: string;
    month: string;
    dateRange: string[];
  };
};

const props = defineProps<Prop>();

const activeName = ref("performance");
const tabList = ref([
  { label: "业绩", name: "performance" },
  { label: "建店", name: "shop" },
  { label: "流量转化", name: "traffic" },
  { label: "商渠与海外", name: "source" },
  { label: "库存", name: "inventory" },
  { label: "交付", name: "deliver" },
  { label: "产品", name: "product" },
  { label: "品牌", name: "brand" },
  { label: "应收", name: "receivable" },
  { label: "流程变革", name: "process" }
]);

const handleClick = (tab: TabsPaneContext) => {
  activeName.value = tab.props.name as string;
};
</script>

<!-- <style lang="scss" scoped></style> -->
