<script setup lang="ts">
import ProjectDonutPanel from "./efficiency/ProjectDonutPanel.vue";
import type { CategoryItem } from "./efficiency/ProjectDonutPanel.vue";
import TimelinesRankPanel from "./efficiency/TimelinesRankPanel.vue";
import type { RankItem } from "./efficiency/TimelinesRankPanel.vue";
import CategoryLevelGrid from "./efficiency/CategoryLevelGrid.vue";
import type { CategoryLevelItem } from "./efficiency/CategoryLevelGrid.vue";

defineOptions({ name: "EfficiencyChart" });

// ── 左侧：项目概况（甜甜圈 + 表格）─────────────────
const totalCount = 300;
const categories: CategoryItem[] = [
  { name: "燃热", total: 100, done: 60, cycle: "4m", color: "#449AFF" },
  { name: "壁挂炉", total: 50, done: 30, cycle: "4m", color: "#72DEB3" },
  { name: "电热", total: 70, done: 40, cycle: "4m", color: "#7585A2" },
  { name: "燃气灶", total: 30, done: 20, cycle: "4m", color: "#F7C739" },
  { name: "油烟机", total: 50, done: 10, cycle: "4m", color: "#F39F6F" }
];

// ── 中间：卡中开发及时率排名 ────────────────────────
const timelinesRanks: RankItem[] = [
  { label: "热水卡中开发及时率", rate: 80 },
  { label: "洗净卡中开发及时率", rate: 68 },
  { label: "天花卡中开发及时率", rate: 62 }
];

// ── 右侧：品类 × 级别项目数网格 ──────────────────────
const categoryLevels: CategoryLevelItem[] = [
  { name: "燃热", levels: { A: 4, B: 6, C: 6, D: 16 } },
  { name: "电热", levels: { A: 4, B: 6, C: 6, D: 16 } },
  { name: "壁挂炉", levels: { A: 4, B: 23, C: 23, D: 16 } },
  { name: "燃气灶", levels: { A: 4, B: 6, C: 6, D: 16 } },
  { name: "比人", levels: { A: 4, B: 23, C: 6, D: 16 } }
];
</script>

<template>
  <div class="efficiency-chart flex items-stretch gap-0 bg-white rounded-[8px] p-[16px] mb-[20px]">
    <!-- 左：项目甜甜圈 + 表格 -->
    <div class="left-panel flex-shrink-0">
      <ProjectDonutPanel :total-count="totalCount" :categories="categories" />
    </div>

    <!-- 中：及时率排名 -->
    <div class="mid-panel flex-shrink-0">
      <TimelinesRankPanel :items="timelinesRanks" />
    </div>

    <!-- 右：品类 × 级别网格 -->
    <div class="right-panel flex-1 min-w-0 border-l border-[#F2F3F5] pl-[16px]">
      <CategoryLevelGrid :categories="categoryLevels" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.efficiency-chart {
  .left-panel {
    padding-right: 16px;
  }

  .mid-panel {
    padding-right: 16px;
  }
}
</style>
