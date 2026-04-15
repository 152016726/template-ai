<template>
  <div>
    <div class="flex items-center mb-[20px]">
      <p class="text-[16px] text-[#000] leading-[20px] font-bold mr-[7px]">{{ options.label }}</p>
      <div class="py-[2px] px-[3px] bg-[#FFEDE8] rounded-[4px] flex items-center justify-center">
        <span class="text-[#FF450E] text-[12px]">核心</span>
      </div>
    </div>
    <div class="flex flex-col gap-[18px]">
      <div class="flex items-center text-[12px] text-[#383838] leading-[18px]">
        <span class="text-[#a6a6a6] mr-[9px]">指标描述</span>
        <p class="indent-[9px]">{{ options.des }}</p>
      </div>
      <div class="flex text-[12px] text-[#383838] leading-[18px]">
        <span class="text-[#a6a6a6] mr-[9px] min-w-[48px]">数据来源</span>
        <p class="indent-[9px] mr-[83px]">{{ options.origin }}</p>
        <div class="min-w-[120px]">
          <span class="text-[#a6a6a6] mr-[16px]">数据更新周期</span>
          <i>{{ options.period }}</i>
        </div>
      </div>
      <div class="flex text-[12px] leading-[18px] mb-[15px]">
        <span class="text-[#a6a6a6] mr-[9px]">统计口径</span>
        <div
          class="flex-1 min-h-[259px] border-[1px] border-[#f5f5f5] border-solid bg-[#FAFAFA] py-[7px] px-[10px] rounded-[4px]"
        >
          <p v-for="(item, index) in options.ranges" :key="index">{{ item }}</p>
        </div>
      </div>
    </div>
    <div class="flex items-center gap-[170px]">
      <span class="text-[#a6a6a6] text-[12px] leading-[18px]">
        财务owner
        <i class="ml-[16px] text-[#383838]">{{ options.dataOwner }}</i>
      </span>
      <span class="text-[#a6a6a6] text-[12px] leading-[18px]">
        业务owner
        <i class="ml-[16px] text-[#383838]">{{ options.bussinessOwner }}</i>
      </span>
      <span class="text-[#a6a6a6] text-[12px] leading-[18px]">
        质量运营owner
        <i class="ml-[16px] text-[#383838]">{{ options.operationsOwner }}</i>
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
type Props = {
  options: {
    label?: string;
    period?: string;
    origin?: string;
    des?: string;
    ranges?: string[];
    dataOwner?: string;
    bussinessOwner?: string;
    operationsOwner?: string;
  };
};

const props = withDefaults(defineProps<Props>(), {});
</script>

<!--<style scoped lang="scss"></style>-->
