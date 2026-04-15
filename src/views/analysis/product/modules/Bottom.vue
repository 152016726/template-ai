<script setup lang="ts">
import { ref } from "vue";
import { type KeyDictRes } from "@/api/dict";
import TabMenu from "@/views/analysis/components/TabMenu.vue";
import Xinzhi from "./parts/Xinzhi.vue";
import Efficiency from "./parts/Efficiency.vue";
import Jiegou from "./parts/Jiegou.vue";
import Technology from "./parts/Technology.vue";
import Quality from "./parts/Quality.vue";
import Cost from "./parts/Cost.vue";

type Prop = {
  opts?: {
    tab: string;
    month: string;
    dateRange: string[];
  };
  keyDict?: KeyDictRes[];
};

const props = defineProps<Prop>();

const visible = ref(false);

const activeName = ref("jiegou");
const tabList = ref([
  {
    label: "结构领先",
    name: "jiegou"
  },
  {
    label: "外观领先",
    name: "guanwan"
  },
  {
    label: "质量领先",
    name: "quality"
  },
  {
    label: "成本领先",
    name: "cost"
  },
  {
    label: "效率领先  ",
    name: "efficiency"
  },
  {
    label: "技术领先",
    name: "technology"
  },
  {
    label: "心智领先",
    name: "xinzhi"
  }
]);

const handleClick = (tab: any) => {
  console.log(tab);
};
</script>

<template>
  <div class="bg-white rounded-lg p-5 shadow-sm border border-[#DEE0E3]">
    <div class="flex items-center gap-[14px] mb-5">
      <i class="i-svg:shop text-[22px]" />
      <span class="text-[16px] text-[#000000] leading-[normal]">市场竞争</span>
      <el-button
        size="small"
        class="m-btn"
        :class="{ active: visible }"
        type="info"
        @click="visible = !visible"
      >
        <span class="mr-[6px]">{{ visible ? "展开" : "收起" }}</span>
        <i class="text-[13px] font-bold" :class="visible ? 'i-svg:uncollase' : 'i-svg:collase'" />
      </el-button>
    </div>
    <div>
      <TabMenu
        v-if="visible"
        v-model="activeName"
        class="mb-2.5"
        :tabs="tabList"
        :disableItems="['guanwan']"
        @change="handleClick"
      />
      <Xinzhi v-if="activeName === 'xinzhi'" />
      <Efficiency v-if="activeName === 'efficiency'" />
      <Jiegou v-if="activeName === 'jiegou'" />
      <!-- <Guanwan v-if="activeName === 'guanwan'" /> -->
      <Quality v-if="activeName === 'quality'" :opts="opts" />
      <Cost v-if="activeName === 'cost'" />
      <Technology v-if="activeName === 'technology'" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.m-btn {
  padding: 0 8px;
  color: #adadad;
  background: #ebebeb;
  border: none;
  border-radius: 3px;

  &.active {
    color: #d43030;
    background: #fff0f0;
  }
}
</style>
