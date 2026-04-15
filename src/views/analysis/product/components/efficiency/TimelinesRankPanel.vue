<script setup lang="ts">
defineOptions({ name: "TimelinesRankPanel" });

export interface RankItem {
  label: string; // 如 "热水卡中开发及时率"
  rate: number; // 0~100 整数百分比
}

interface Props {
  title?: string;
  items?: RankItem[];
}

withDefaults(defineProps<Props>(), {
  title: "卡中开发及时率",
  items: () => [
    { label: "热水卡中开发及时率", rate: 80 },
    { label: "洗净卡中开发及时率", rate: 68 },
    { label: "天花卡中开发及时率", rate: 62 }
  ]
});

// 奖牌配置
const medalConfig = [
  { bg: "#FFC738", shadow: "#E6A800", numColor: "#8B5E00" }, // 金
  { bg: "#C0C8D4", shadow: "#9FAAB8", numColor: "#3D4B5C" }, // 银
  { bg: "#D4916E", shadow: "#B56A48", numColor: "#5E2D0E" } // 铜
];
</script>

<template>
  <div class="timeliness-rank-panel px-[16px]">
    <div
      v-for="(item, index) in items"
      :key="index"
      class="rank-item flex items-end mb-[14px] last:mb-0"
    >
      <!-- 奖牌 + 标签 -->
      <div class="flex items-center gap-[8px] mb-[4px]">
        <!-- 奖牌圆形 -->
        <div
          class="medal flex items-center justify-center w-[33px] h-[33px] rounded-full text-white text-[11px] font-bold flex-shrink-0"
          :style="{
            background: medalConfig[index]?.bg ?? '#ccc',
            boxShadow: `0 2px 0 ${medalConfig[index]?.shadow ?? '#999'}`
          }"
        >
          {{ index + 1 }}
        </div>
      </div>
      <div class="flex flex-col justify-start pl-[15px]">
        <span class="text-[12px] text-[#4E5969]">{{ item.label }}</span>
        <!-- 数值 -->
        <div class="text-[28px] font-bold text-[#1D2129] leading-none">{{ item.rate }}%</div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.timeliness-rank-panel {
  .rank-item {
    .medal {
      letter-spacing: 0;
    }
  }
}
</style>
