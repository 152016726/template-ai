<script setup lang="ts">
import { formatColumnNum } from "@/utils/caculate";

defineOptions({
  name: "incomeCard"
});
</script>

<template>
  <div class="flex flex-col">
    <span class="text-[14px] leading-tight text-[#646A73] mb-2">营业收入</span>
    <div class="flex items-end mb-2">
      <span class="text-[28px] leading-[28px] font-semibold mr-3 text-[#1F2329]">
        {{ formatColumnNum(22390.82, "万") }}
      </span>
      <span class="text-[12px] leading-[12px] text-[#F53F3F]">
        同比：{{ formatColumnNum(-0.6852, "%") }}
      </span>
    </div>
    <div class="flex items-center">
      <div
        class="py-[4px] px-[6px] text-[12px] leading-tight text-[#F53F3F] bg-[#FEECEC] rounded mr-2"
      >
        未达成
      </div>
      <div class="text-xs leading-tight text-[#646A73] flex items-center">
        <span class="mr-3">
          <i class="text-[#8F959E] not-italic">目标：</i>
          {{ formatColumnNum(-42390.82, "万") }}
        </span>
        <span>
          <i class="text-[#8F959E] not-italic">缺口：</i>
          {{ formatColumnNum(-22390.82, "万") }}
        </span>
      </div>
    </div>
  </div>
</template>

<!--<style lang="scss" scoped></style>-->
