<script setup lang="ts">
import { ref } from "vue";

// Define option types if this will be dynamic later
interface StoreData {
  title: string;
  count: number;
  unit: string;
  trend: number;
  status: "completed" | "uncompleted"; // '未达成'
  target: number;
  gap: number;
  hasDropdown?: boolean;
}

const storeData = ref<StoreData[]>([
  {
    title: "门店总数",
    count: 600,
    unit: "家",
    trend: 50,
    status: "uncompleted",
    target: 1640,
    gap: 1040,
    hasDropdown: false
  },
  {
    title: "专卖店数量",
    count: 550,
    unit: "家",
    trend: 50,
    status: "uncompleted",
    target: 1400,
    gap: 850,
    hasDropdown: true
  },
  {
    title: "联营店数量",
    count: 50,
    unit: "家",
    trend: 20,
    status: "uncompleted",
    target: 240,
    gap: 190,
    hasDropdown: true
  }
]);
</script>

<template>
  <div
    class="store-count-container flex items-center bg-white p-5 rounded-lg border border-[#DEE0E3] shadow-sm"
  >
    <!-- Total Block -->
    <div class="store-block flex-1">
      <div class="mb-2 text-[#646A73] text-sm">{{ storeData[0].title }}</div>
      <div class="flex items-end gap-2 mb-2">
        <span class="text-[#1F2329] text-[32px] font-semibold leading-none">
          {{ storeData[0].count }}
          <span class="text-sm font-normal text-[#8F959E]">{{ storeData[0].unit }}</span>
        </span>
        <span class="text-[#00B42A] text-xs mb-1 font-medium bg-[#E6F8EA] px-1.5 py-0.5 rounded">
          净增: {{ storeData[0].trend }}{{ storeData[0].unit }}
        </span>
      </div>
      <div class="flex items-center text-xs text-[#646A73] gap-3">
        <span class="text-[#F53F3F] bg-[#FEECEC] px-1.5 py-0.5 rounded text-[10px]">未达成</span>
        <span>目标: {{ storeData[0].target }}{{ storeData[0].unit }}</span>
        <span class="text-[#8F959E]">缺口: {{ storeData[0].gap }}{{ storeData[0].unit }}</span>
      </div>
    </div>

    <!-- Divider = -->
    <div class="divider text-[#DEE0E3] text-2xl font-light px-8">=</div>

    <!-- Specialty Stores -->
    <div class="store-block flex-1">
      <div class="flex items-center gap-1 mb-2">
        <span class="text-[#646A73] text-sm">{{ storeData[1].title }}</span>
        <span
          v-if="storeData[1].hasDropdown"
          class="bg-[#F2F3F5] text-[#646A73] hover:bg-[#DEE0E3] transition-colors w-4 h-4 flex items-center justify-center rounded text-[10px] cursor-pointer"
        >
          ▼
        </span>
      </div>
      <div class="flex items-end gap-2 mb-2">
        <span class="text-[#1F2329] text-[32px] font-semibold leading-none">
          {{ storeData[1].count }}
          <span class="text-sm font-normal text-[#8F959E]">{{ storeData[1].unit }}</span>
        </span>
        <span class="text-[#00B42A] text-xs mb-1 font-medium bg-[#E6F8EA] px-1.5 py-0.5 rounded">
          净增: {{ storeData[1].trend }}{{ storeData[1].unit }}
        </span>
      </div>
      <div class="flex items-center text-xs text-[#646A73] gap-3">
        <span class="text-[#F53F3F] bg-[#FEECEC] px-1.5 py-0.5 rounded text-[10px]">未达成</span>
        <span>目标: {{ storeData[1].target }}{{ storeData[1].unit }}</span>
        <span class="text-[#8F959E]">缺口: {{ storeData[1].gap }}{{ storeData[1].unit }}</span>
      </div>
    </div>

    <!-- Divider + -->
    <div class="divider text-[#DEE0E3] text-2xl font-light px-8">+</div>

    <!-- Joint Ventures -->
    <div class="store-block flex-1">
      <div class="flex items-center gap-1 mb-2">
        <span class="text-[#646A73] text-sm">{{ storeData[2].title }}</span>
        <span
          v-if="storeData[2].hasDropdown"
          class="bg-[#F2F3F5] text-[#646A73] hover:bg-[#DEE0E3] transition-colors w-4 h-4 flex items-center justify-center rounded text-[10px] cursor-pointer"
        >
          ▼
        </span>
      </div>
      <div class="flex items-end gap-2 mb-2">
        <span class="text-[#1F2329] text-[32px] font-semibold leading-none">
          {{ storeData[2].count }}
          <span class="text-sm font-normal text-[#8F959E]">{{ storeData[2].unit }}</span>
        </span>
        <span class="text-[#00B42A] text-xs mb-1 font-medium bg-[#E6F8EA] px-1.5 py-0.5 rounded">
          净增: {{ storeData[2].trend }}{{ storeData[2].unit }}
        </span>
      </div>
      <div class="flex items-center text-xs text-[#646A73] gap-3">
        <span class="text-[#F53F3F] bg-[#FEECEC] px-1.5 py-0.5 rounded text-[10px]">未达成</span>
        <span>目标: {{ storeData[2].target }}{{ storeData[2].unit }}</span>
        <span class="text-[#8F959E]">缺口: {{ storeData[2].gap }}{{ storeData[2].unit }}</span>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
/* Adjust arrow rotation if needed */
</style>
