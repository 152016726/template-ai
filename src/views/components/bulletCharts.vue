<template>
  <div class="w-full h-full bullet-charts flex">
    <span class="text-[12px] text-[#ADADAD] mr-[12px]">{{ title }}</span>
    <div class="flex flex-col">
      <el-progress
        class="w-[249px] mb-[10px]"
        :stroke-width="18"
        :percentage="rate"
        :color="['#597FF2']"
        :show-text="false"
        :stroke-linecap="'square'"
      />
      <div class="flex items-center">
        <div class="flex items-center">
          <span class="text-[12px] text-[#ADADAD]">销售额：</span>
          <span class="text-[12px] text-[#333333] flex w-[100px]">{{ formatNum(amount) }}</span>
        </div>
        <div class="flex items-center">
          <span class="text-[12px] text-[#ADADAD]">占比：</span>
          <span class="text-[12px] text-[#333333]">{{ proportion }}</span>
        </div>
      </div>
    </div>
    <span class="text-[12px] ml-[12px]" :class="rate >= 100 ? 'color-06C913' : 'color-d9001b'">
      {{ rate }}%达成
    </span>
  </div>
</template>

<script lang="ts" setup>
import { formatNum } from "@/utils/caculate";
type Props = {
  title?: string;
  amount?: number;
  rate?: number;
  proportion?: string;
};

defineProps<Props>();
</script>

<style lang="scss" scoped>
.bullet-charts {
  .el-progress {
    --el-border-color-lighter: #f2f2f2;

    :deep() {
      .el-progress-bar__outer,
      .el-progress-bar__inner {
        border-radius: 0;
      }
    }
  }
}
</style>
