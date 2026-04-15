<script setup lang="ts">
import { computed } from "vue";

interface Props {
  title: string;
  count: string;
  countColor?: string; // Hex color
  trend: string;
  trendLabel?: string;
  trendColor?: string; // Hex color, if not provided, depends on isPositive logic if we had one, but here we pass explicit string
  isCompleted: boolean;
  target: string;
  gap: string;
}

const props = withDefaults(defineProps<Props>(), {
  countColor: "#D9001B",
  trendLabel: "同比",
  trendColor: "#D9001B"
});

const statusText = computed(() => (props.isCompleted ? "达成" : "未达成"));
const statusBg = computed(() => (props.isCompleted ? "#52C41A" : "#D9001B"));
// If we want the trend color to match status or be independent, we use the prop.
</script>

<template>
  <div class="good-product-metric flex flex-col gap-2">
    <div class="text-[#333] font-bold text-sm">{{ title }}</div>

    <div class="flex items-baseline gap-2">
      <div
        class="font-bold text-[32px] leading-none whitespace-nowrap"
        :style="{ color: countColor }"
      >
        {{ count }}
      </div>
      <div class="text-xs font-medium" :style="{ color: trendColor }">
        {{ trendLabel }}: {{ trend }}
      </div>
    </div>

    <div class="flex items-center gap-4 text-xs text-[#666]">
      <div
        class="text-white px-2 py-0.5 rounded text-[10px]"
        :style="{ backgroundColor: statusBg }"
      >
        {{ statusText }}
      </div>
      <div class="whitespace-nowrap">目标: {{ target }}</div>
      <div class="text-[#999] whitespace-nowrap">缺口: {{ gap }}</div>
    </div>
  </div>
</template>
