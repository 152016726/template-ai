<script setup lang="ts">
import { computed } from "vue";
import HeaterBox from "./HeaterBox.vue";

defineOptions({ name: "CategoryLevelGrid" });

// ── 数据接口 ──────────────────────────────────────────
export interface LevelData {
  A: number;
  B: number;
  C: number;
  D: number;
}

export interface CategoryLevelItem {
  name: string;
  levels: LevelData;
}

interface Props {
  categories?: CategoryLevelItem[];
}

const props = withDefaults(defineProps<Props>(), {
  categories: () => [
    { name: "燃热", levels: { A: 4, B: 6, C: 6, D: 16 } },
    { name: "电热", levels: { A: 4, B: 6, C: 6, D: 16 } },
    { name: "壁挂炉", levels: { A: 4, B: 23, C: 23, D: 16 } },
    { name: "燃气灶", levels: { A: 4, B: 6, C: 6, D: 16 } },
    { name: "比人", levels: { A: 4, B: 23, C: 6, D: 16 } }
  ]
});

const levelKeys: (keyof LevelData)[] = ["A", "B", "C", "D"];

// 全局最大值用来统一条形图比例
const globalMax = computed(() => {
  let max = 1;
  props.categories.forEach(cat => {
    levelKeys.forEach(k => {
      if (cat.levels[k] > max) max = cat.levels[k];
    });
  });
  return max;
});

function barWidth(val: number) {
  return `${Math.round((val / globalMax.value) * 100)}%`;
}
</script>

<template>
  <div class="category-level-grid flex">
    <!-- 每个品类一列 -->
    <div
      v-for="cat in categories"
      :key="cat.name"
      class="category-col flex-1 min-w-0 pl-[14px] border-l border-[#EAECF0] first:border-l-0 first:pl-0"
    >
      <!-- A / B / C / D 各级 -->
      <HeaterBox />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.category-level-grid {
  .category-col {
    + .category-col {
      margin-left: 0;
    }
  }
}
</style>
