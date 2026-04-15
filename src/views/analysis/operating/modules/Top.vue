<template>
  <div class="top-section w-full mb-6 relative">
    <RankCarousel :data="mockRankData" :itemsPerPage="3" />
  </div>
</template>

<script lang="ts" setup>
import { ref } from "vue";
import RankCarousel from "../components/RankCarousel.vue";
import type { RankCategory } from "../components/RankCarousel.vue";

const props = defineProps<{
  opts: any;
}>();

const mockRankData = ref<RankCategory[]>([
  {
    title: "极致降本项目",
    subTitle: "万家乐2026年赛马机制",
    bgImage:
      "https://images.unsplash.com/photo-1620120119131-fd136e6ba91e?auto=format&fit=crop&q=80",
    showAvatar: false,
    list: [
      { id: 1, rank: 2, name: "云南省区", score: 91 },
      { id: 2, rank: 1, name: "湖南省区", score: 95 },
      { id: 3, rank: 3, name: "陕西省区", score: 87 },
      { id: 4, rank: 4, name: "四川省区", score: 86, trend: "up", trendValue: 1 },
      { id: 5, rank: 5, name: "甘宁青省区", score: 85, trend: "up", trendValue: 4 },
      { id: 6, rank: 6, name: "新疆省区", score: 84, trend: "down", trendValue: 4 },
      { id: 7, rank: 7, name: "重庆省区", score: 83, trend: "up", trendValue: 1 },
      { id: 8, rank: 8, name: "浙江省区", score: 0, trend: "up", trendValue: 1 }
    ]
  },
  {
    title: "销售龙虎榜",
    subTitle: "万家乐2026年销售排名赛马机制",
    bgImage: "https://images.unsplash.com/photo-1542204165-65bf26472b9b?auto=format&fit=crop&q=80",
    showAvatar: false,
    list: [
      { id: 1, rank: 2, name: "云南省区", score: 91 },
      { id: 2, rank: 1, name: "湖南省区", score: 95 },
      { id: 3, rank: 3, name: "陕西省区", score: 87 },
      { id: 4, rank: 4, name: "四川省区", score: 86, trend: "up", trendValue: 1 },
      { id: 5, rank: 5, name: "甘宁青省区", score: 85, trend: "up", trendValue: 4 },
      { id: 6, rank: 6, name: "新疆省区", score: 84, trend: "down", trendValue: 4 },
      { id: 7, rank: 7, name: "重庆省区", score: 83, trend: "up", trendValue: 1 },
      { id: 8, rank: 8, name: "浙江省区", score: 0, trend: "up", trendValue: 1 }
    ]
  },
  {
    title: "服务飞跃",
    subTitle: "万家乐2026年服务赛马机制",
    bgImage: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80",
    showAvatar: true,
    list: [
      {
        id: 1,
        rank: 2,
        name: "曾小北",
        score: 91,
        avatar: "https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png"
      },
      {
        id: 2,
        rank: 1,
        name: "沈小茜",
        score: 95,
        avatar: "https://cube.elemecdn.com/e/fd/0fc7d20532fdaf769a25683617711png.png"
      },
      {
        id: 3,
        rank: 3,
        name: "白小丁",
        score: 87,
        avatar: "https://cube.elemecdn.com/9/c2/f0ee8a3c7c9638a54940382568c9dpng.png"
      },
      {
        id: 4,
        rank: 4,
        name: "王预言",
        score: 86,
        trend: "up",
        trendValue: 1,
        avatar: "https://cube.elemecdn.com/e/fd/0fc7d20532fdaf769a25683617711png.png"
      },
      {
        id: 5,
        rank: 5,
        name: "于小小",
        score: 85,
        trend: "up",
        trendValue: 4,
        avatar: "https://cube.elemecdn.com/e/fd/0fc7d20532fdaf769a25683617711png.png"
      },
      {
        id: 6,
        rank: 6,
        name: "石新宇",
        score: 84,
        trend: "down",
        trendValue: 4,
        avatar: "https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png"
      },
      {
        id: 7,
        rank: 7,
        name: "彭瑞",
        score: 83,
        trend: "up",
        trendValue: 1,
        avatar: "https://cube.elemecdn.com/e/fd/0fc7d20532fdaf769a25683617711png.png"
      },
      {
        id: 8,
        rank: 8,
        name: "卡就明",
        score: 0,
        trend: "up",
        trendValue: 1,
        avatar: "https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png"
      }
    ]
  },
  {
    title: "质量之星",
    subTitle: "万家乐2026年质量排名赛马机制",
    bgImage:
      "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80",
    showAvatar: false,
    list: [
      { id: 1, rank: 2, name: "华东大区", score: 98 },
      { id: 2, rank: 1, name: "华南大区", score: 99 },
      { id: 3, rank: 3, name: "华北大区", score: 96 },
      { id: 4, rank: 4, name: "东北大区", score: 94, trend: "up", trendValue: 2 },
      { id: 5, rank: 5, name: "西南大区", score: 93, trend: "down", trendValue: 1 }
    ]
  }
]);
</script>

<style lang="scss" scoped>
.top-section {
  padding: 10px 0;
}
</style>
