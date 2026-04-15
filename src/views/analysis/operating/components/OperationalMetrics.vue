<script setup lang="ts">
import { Icon } from "@iconify/vue";

defineOptions({
  name: "OperationalMetrics"
});

export interface MetricItem {
  id: string | number;
  title: string;
  icon: string;
  theme: "red" | "blue";
  titleColor?: "red" | "default";
  targetCount: number | string;
  achievedCount: number | string;
}

const props = withDefaults(
  defineProps<{
    data?: MetricItem[];
  }>(),
  {
    data: () => []
  }
);
</script>

<template>
  <div class="metrics-wrapper w-full overflow-x-auto pb-[30px] custom-scrollbar">
    <div class="flex gap-3 min-w-max">
      <div
        v-for="item in data"
        :key="item.id"
        class="metric-card flex-1 flex items-center px-[16px] py-[12px] rounded-[6px] shrink-0"
        :class="item.theme === 'red' ? 'bg-[#FFF5F5]' : 'bg-[#F2F7FF]'"
      >
        <!-- Icon Wrapper -->
        <div
          class="icon-wrapper w-[28px] h-[28px] rounded-full flex items-center justify-center mr-[12px] shrink-0"
          :class="
            item.theme === 'red' ? 'bg-[#FFE2E2] text-[#F53F3F]' : 'bg-[#E1EFFF] text-[#165DFF]'
          "
        >
          <Icon :icon="item.icon" class="text-[16px]" />
        </div>

        <!-- Content -->
        <div class="content flex items-center whitespace-nowrap">
          <span
            class="title text-[15px] font-bold mr-[16px]"
            :class="item.titleColor === 'red' ? 'text-[#F53F3F]' : 'text-[#1D2129]'"
          >
            {{ item.title }}
          </span>

          <div class="stats flex items-center gap-[12px] text-[12px] text-[#86909C]">
            <span class="flex items-center">
              <span class="inline-flex">指标数</span>
              <strong class="text-[#1D2129] ml-[4px] font-bold text-[14px]">
                {{ item.targetCount }}
              </strong>
            </span>
            <span class="flex items-center">
              <span class="inline-flex">达成</span>
              <strong class="text-[#00B42A] ml-[4px] font-bold text-[14px]">
                {{ item.achievedCount }}
              </strong>
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.metric-card {
  min-width: 200px;
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);

  &:hover {
    box-shadow: 0 4px 12px rgb(0 0 0 / 5%);
    transform: translateY(-2px);
  }
}

.custom-scrollbar {
  &::-webkit-scrollbar {
    height: 6px;
  }

  &::-webkit-scrollbar-thumb {
    background-color: #e5e6eb;
    border-radius: 3px;

    &:hover {
      background-color: #c9cdd4;
    }
  }

  &::-webkit-scrollbar-track {
    background-color: transparent;
  }
}
</style>
