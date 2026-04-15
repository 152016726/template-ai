<script setup lang="ts">
import { computed } from "vue";

interface Props {
  title: string;
  count: number | string;
  unit: string;
  closedLoopCount: number | string;
  isCompleted: boolean;
  target: string;
  gap: string;
}

const props = defineProps<Props>();

const statusText = computed(() => (props.isCompleted ? "达成" : "未达成"));
const statusBg = computed(() => (props.isCompleted ? "#52C41A" : "#D9001B"));
</script>

<template>
  <div class="touchpoint-metric flex flex-col gap-2">
    <div class="text-[#333] font-bold text-sm">{{ title }}</div>

    <div class="flex items-baseline gap-4">
      <div class="text-[#D9001B] font-bold text-[32px] leading-none">
        {{ count }}
        <span class="text-base">{{ unit }}</span>
      </div>
      <div class="text-[#D9001B] text-sm">闭环: {{ closedLoopCount }}{{ unit }}</div>
    </div>

    <div class="flex items-center gap-4 text-xs text-[#666]">
      <div
        class="text-white px-2 py-0.5 rounded text-[10px]"
        :style="{ backgroundColor: statusBg }"
      >
        {{ statusText }}
      </div>
      <div>目标: {{ target }}</div>
      <div class="text-[#999]">缺口: {{ gap }}</div>
    </div>
  </div>
</template>

<!-- <style scoped></style> -->
