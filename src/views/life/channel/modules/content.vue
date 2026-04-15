<template>
  <div class="bg-[#fff] p-[20px]">
    <el-tabs v-model="activeName" class="demo-tabs" @tab-click="handleClick">
      <el-tab-pane
        v-for="item in tabList"
        :key="item.channelLvl1"
        :label="item.channelLvl1"
        :name="item.channelLvl1"
      />
    </el-tabs>
    <Sale :channelLvl1="activeName" :product_cycle="product_cycle" />
  </div>
</template>

<script lang="ts" setup>
import { ref, onBeforeMount } from "vue";
import { type TabsPaneContext } from "element-plus";
import Sale from "./parts/sale.vue";
import { getLifeCycMgmChnFilter } from "@/api/life/cyc";

defineOptions({
  name: "LifeChannelContent"
});

defineProps({
  product_cycle: {
    type: String,
    default: ""
  }
});
const activeName = ref("线上");
const tabList = ref([]);

const handleClick = (tab: TabsPaneContext) => {
  activeName.value = tab.props.name as string;
};
onBeforeMount(() => {
  initData();
});
function initData() {
  getLifeCycMgmChnFilter().then(res => {
    tabList.value = res.data;
  });
}
</script>

<style lang="scss" scoped>
:deep(.el-tabs__nav-wrap) {
  &::after {
    display: none;
  }
}

:deep(.el-tabs__item) {
  height: auto;
  padding-bottom: 8px;
  line-height: 1;
}
</style>
