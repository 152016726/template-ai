<script setup lang="ts">
import { ref } from "vue";
import { IconifyIconOffline } from "@/components/ReIcon";
// Assuming we might use some icons, for now I will use text placeholders or simple divs if icons aren't readily available in context.
// Actually, I'll use simple colored boxes or generic text for platform icons if I don't have specific assets.

interface PlatformItem {
  id: string;
  name: string;
  iconBg: string; // mocking icon color
  count: string;
  trend: string;
  trendUp: boolean;
  freeRatio: string;
  freeCount: string;
  paidRatio: string;
  paidCount: string;
  hasBreakdown: boolean;
}

const listData = ref<PlatformItem[]>([
  {
    id: "douyin",
    name: "抖音",
    iconBg: "#000000",
    count: "590.82w",
    trend: "22.4%",
    trendUp: false,
    hasBreakdown: false,
    freeRatio: "",
    freeCount: "",
    paidRatio: "",
    paidCount: ""
  },
  {
    id: "redbook",
    name: "小红书",
    iconBg: "#FF2442",
    count: "590.82w",
    trend: "22.4%",
    trendUp: false,
    hasBreakdown: false,
    freeRatio: "",
    freeCount: "",
    paidRatio: "",
    paidCount: ""
  },
  {
    id: "tmall",
    name: "天猫",
    iconBg: "#FF0036",
    count: "590.82w",
    trend: "22.4%",
    trendUp: false,
    hasBreakdown: true,
    freeRatio: "20%",
    freeCount: "64.16w",
    paidRatio: "80%",
    paidCount: "64.16w"
  },
  {
    id: "jd",
    name: "京东",
    iconBg: "#E1251B",
    count: "590.82w",
    trend: "22.4%",
    trendUp: false,
    hasBreakdown: true,
    freeRatio: "20%",
    freeCount: "64.16w",
    paidRatio: "80%",
    paidCount: "64.16w"
  }
]);
</script>

<template>
  <div class="platform-list w-full flex flex-col gap-6">
    <div class="text-[#999] text-xs mb-2">品牌与指数</div>

    <div
      v-for="item in listData"
      :key="item.id"
      class="flex gap-4 items-start border-b border-[#f0f0f0] pb-4 last:border-none"
    >
      <i :class="['i-svg:' + item.id, 'text-[36px]']" />

      <div class="flex-1">
        <div class="flex items-center gap-2 mb-1">
          <span class="font-bold text-[#333]">{{ item.count }}</span>
          <span class="text-xs" :class="item.trendUp ? 'text-[#52C41A]' : 'text-[#D9001B]'">
            {{ item.trendUp ? "↑" : "↓" }} {{ item.trend }}
          </span>
        </div>

        <div v-if="item.hasBreakdown" class="text-xs text-[#666] flex flex-col gap-1">
          <div class="flex justify-between w-[200px]">
            <span>
              免费占比
              <span class="text-[#333] font-medium">{{ item.freeRatio }}</span>
            </span>
            <span class="text-[#999]">({{ item.freeCount }})</span>
          </div>
          <div class="flex justify-between w-[200px]">
            <span>
              付费占比
              <span class="text-[#333] font-medium">{{ item.paidRatio }}</span>
            </span>
            <span class="text-[#999]">({{ item.paidCount }})</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<!-- <style scoped></style> -->
