<script setup lang="ts">
import { computed } from "vue";
import { Icon } from "@iconify/vue";

defineOptions({
  name: "RankCard"
});

export interface RankItem {
  id: string | number;
  rank: number;
  name: string;
  score: number | string;
  trend?: "up" | "down" | "none"; // Arrow direction
  trendValue?: number | string;
  avatar?: string;
}

const props = withDefaults(
  defineProps<{
    title: string;
    subTitle?: string;
    bgImage?: string;
    list?: RankItem[];
    showAvatar?: boolean;
  }>(),
  {
    subTitle: "",
    bgImage: "",
    list: () => [],
    showAvatar: false
  }
);

// Top 3 items
const top3List = computed(() => {
  return props.list.filter(item => item.rank <= 3).sort((a, b) => a.rank - b.rank);
});

// Calculate CSS class based on rank (for colors)
const getMedalClass = (rank: number) => {
  if (rank === 1) return "rank-gold";
  if (rank === 2) return "rank-silver";
  if (rank === 3) return "rank-bronze";
  return "";
};

// Items from rank 4 onwards
const restList = computed(() => {
  return props.list.filter(item => item.rank > 3).sort((a, b) => a.rank - b.rank);
});
</script>

<template>
  <div class="rank-card w-full rounded-lg bg-white overflow-hidden p-[15px] h-full shadow-sm">
    <!-- Header with Background Image / Gradient -->
    <div
      class="header relative h-[120px] w-full bg-cover bg-center rounded-lg overflow-hidden flex flex-col justify-center"
      :style="{
        backgroundImage: bgImage
          ? `url(${bgImage})`
          : 'linear-gradient(to right, #0f172a, #1e293b, #0f172a)'
      }"
    />

    <!-- Content -->
    <div class="content flex-1 pt-[24px] px-[12px] flex flex-col">
      <!-- Top 3 Section -->
      <div class="top3-wrapper flex justify-around items-end h-[120px] mb-6 px-4">
        <!-- Reorder nicely: Rank 2, Rank 1, Rank 3 -->
        <template v-for="(rankNum, idx) in [2, 1, 3]" :key="idx">
          <div
            v-if="top3List.find(i => i.rank === rankNum)"
            class="top-item flex flex-col items-center justify-end relative"
            :class="[rankNum === 1 ? 'z-10 -ml-2 -mr-2 scale-110 mb-2' : 'z-0']"
          >
            <!-- Big Medal Type -->
            <div class="medal-wrap relative mb-2 flex flex-col items-center justify-center">
              <img
                class="medal-icon flex items-center justify-center rounded-full font-bold shadow-md shadow-gray-200"
                :class="[
                  rankNum === 1
                    ? 'w-[48px] h-[48px] bg-gradient-to-br from-yellow-200 to-yellow-500 text-white text-xl border-[3px] border-yellow-100'
                    : rankNum === 2
                      ? 'w-[40px] h-[40px] bg-gradient-to-br from-gray-200 to-gray-400 text-white text-lg border-[3px] border-gray-100'
                      : 'w-[40px] h-[40px] bg-gradient-to-br from-orange-200 to-orange-400 text-white text-lg border-[3px] border-orange-100'
                ]"
                src="https://cube.elemecdn.com/e/fd/0fc7d20532fdaf769a25683617711png.png"
              />
            </div>

            <div class="name text-[12px] text-gray-600 truncate max-w-[80px] mt-1">
              {{ top3List.find(i => i.rank === rankNum)?.name }}
            </div>
            <div class="score text-[18px] font-bold text-gray-800 leading-tight">
              {{ top3List.find(i => i.rank === rankNum)?.score }}
            </div>
          </div>
        </template>
      </div>

      <!-- Rest of the List -->
      <div
        class="rest-list flex-1 border border-solid border-[#DCDCDC] rounded-[6px] overflow-hidden"
      >
        <div
          v-for="(item, index) in restList"
          :key="item.id"
          :class="[index % 2 === 0 ? 'bg-[#F8F9FA]' : 'bg-[#ffffff]']"
          class="list-item flex items-center justify-between py-[10px] px-3 hover:bg-[#EDEEEE]"
        >
          <div class="flex items-center">
            <span class="rank-num w-[24px] text-[12px] text-gray-400">
              {{ item.rank }}
            </span>
            <el-avatar v-if="showAvatar && item.avatar" class="mr-2" :size="18" :src="item.avatar">
              <img src="https://cube.elemecdn.com/e/fd/0fc7d20532fdaf769a25683617711png.png" />
            </el-avatar>
            <span class="name text-[13px] text-gray-700 min-w-[70px]">{{ item.name }}</span>
          </div>

          <div class="flex items-center justify-end min-w-[60px] ml-auto">
            <div
              v-if="item.trend !== 'none'"
              class="trend flex items-center text-[12px] mr-3"
              :class="item.trend === 'up' ? 'text-green-500' : 'text-red-500'"
            >
              <Icon
                :icon="item.trend === 'up' ? 'ri:arrow-up-s-fill' : 'ri:arrow-down-s-fill'"
                class="text-[14px]"
              />
              <span>{{ item.trendValue }}</span>
            </div>
            <span class="score text-[12px] text-gray-600 w-[24px] text-right">
              {{ item.score }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.rank-card {
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0 4px 12px rgb(0 0 0 / 5%);
  }
}
</style>
