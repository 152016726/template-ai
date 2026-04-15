<script setup lang="ts">
defineOptions({ name: "CostOverviewCard" });

export interface SummaryInfo {
  id?: string | number;
  targetLabel: string;
  targetValue: string | number;
  statusLabel: string;
  subTarget: string;
  achievedLabel: string;
  yoy?: string; // 同比
}

defineProps<{
  data: SummaryInfo;
}>();
</script>

<template>
  <div class="mb-[30px]">
    <div class="text-[12px] text-[#4E5969] mb-2">{{ data.targetLabel }}</div>
    <div class="flex items-baseline gap-[8px] mb-3">
      <div class="text-[32px] font-bold text-[#F53F3F] leading-none">
        {{ data.targetValue }}
      </div>
      <span v-if="data.yoy" class="text-[12px] text-[#86909C]">同比: {{ data.yoy }}</span>
    </div>
    <div class="flex items-center text-[12px] gap-3">
      <span class="bg-[#F53F3F] text-white px-[4px] py-[2px] rounded-sm text-[10px] leading-tight">
        {{ data.statusLabel }}
      </span>
      <span class="text-[#86909C]">{{ data.subTarget }}</span>
      <span class="text-[#86909C]">{{ data.achievedLabel }}</span>
    </div>
  </div>
</template>

<!-- <style lang="scss" scoped></style> -->
