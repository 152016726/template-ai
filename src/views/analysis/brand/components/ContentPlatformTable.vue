<script setup lang="ts">
import { ref } from "vue";
import { IconifyIconOffline } from "@/components/ReIcon";

interface RankItem {
  rank: number;
  name: string;
  value: string;
  trend: string;
  trendUp: boolean;
}

interface Asset {
  label: string;
  value: string;
  trend: string;
}

interface PlatformRow {
  id: string;
  name: string;
  iconBg: string; // Hex color

  voiceMain: string;
  voiceTrend: string;
  voiceTrendUp: boolean;
  voiceTopLabel?: string;
  voiceRanks: RankItem[];

  interactMain: string;
  interactTrend: string;
  interactTrendUp: boolean;
  interactTopLabel?: string;
  interactRanks: RankItem[];

  fansCount: string;
  fansTrend: string;
  fansTrendUp: boolean;

  assets: Asset[];
}

const listData = ref<PlatformRow[]>([
  {
    id: "weixin",
    name: "微信",
    iconBg: "#07C160",
    voiceMain: "万家乐: 390.82w",
    voiceTrend: "18.4%",
    voiceTrendUp: true,
    voiceTopLabel: "TOP 4",
    voiceRanks: [
      { rank: 1, name: "海尔: 2390.82w", value: "", trend: "18.4%", trendUp: true },
      { rank: 2, name: "美的: 1390.82w", value: "", trend: "22.4%", trendUp: true },
      { rank: 3, name: "万和: 590.82w", value: "", trend: "-22.4%", trendUp: false },
      { rank: 4, name: "林内: 190.82w", value: "", trend: "-12.4%", trendUp: false }
    ],
    interactMain: "万家乐: 390.82w",
    interactTrend: "",
    interactTrendUp: true,
    interactTopLabel: "TOP 4",
    interactRanks: [
      { rank: 1, name: "海尔: 2390.82w", value: "", trend: "18.4%", trendUp: true },
      { rank: 2, name: "美的: 1390.82w", value: "", trend: "22.4%", trendUp: true },
      { rank: 3, name: "万和: 590.82w", value: "", trend: "-22.4%", trendUp: false },
      { rank: 4, name: "林内: 190.82w", value: "", trend: "-12.4%", trendUp: false }
    ],
    fansCount: "220w",
    fansTrend: "18.4%",
    fansTrendUp: true,
    assets: []
  },
  {
    id: "douyin",
    name: "抖音",
    iconBg: "#000000",
    voiceMain: "万家乐: 390.82w",
    voiceTrend: "18.4%",
    voiceTrendUp: true,
    voiceTopLabel: "TOP 3",
    voiceRanks: [
      { rank: 1, name: "海尔: 2390.82w", value: "", trend: "18.4%", trendUp: true },
      { rank: 2, name: "美的: 1390.82w", value: "", trend: "22.4%", trendUp: true },
      { rank: 3, name: "万和: 590.82w", value: "", trend: "-22.4%", trendUp: false },
      { rank: 4, name: "林内: 190.82w", value: "", trend: "-12.4%", trendUp: false }
    ],
    interactMain: "万家乐: 390.82w",
    interactTrend: "",
    interactTrendUp: true,
    interactTopLabel: "TOP 4",
    interactRanks: [
      { rank: 1, name: "海尔: 2390.82w", value: "", trend: "18.4%", trendUp: true },
      { rank: 2, name: "美的: 1390.82w", value: "", trend: "22.4%", trendUp: true },
      { rank: 3, name: "万和: 590.82w", value: "", trend: "-22.4%", trendUp: false },
      { rank: 4, name: "林内: 190.82w", value: "", trend: "-12.4%", trendUp: false }
    ],
    fansCount: "590.82w",
    fansTrend: "22.4%",
    fansTrendUp: false,
    assets: [
      { label: "[18-23]占比", value: "2.4% (64.16w)", trend: "1.4%" },
      { label: "[24-30]占比", value: "25% (64.16w)", trend: "12.4%" },
      { label: "[31-40]占比", value: "44% (64.16w)", trend: "12.4%" }
    ]
  },
  {
    id: "redbook",
    name: "小红书",
    iconBg: "#FF2442",
    voiceMain: "万家乐: 390.82w",
    voiceTrend: "18.4%",
    voiceTrendUp: true,
    voiceTopLabel: "TOP 3",
    voiceRanks: [
      { rank: 1, name: "海尔: 2390.82w", value: "", trend: "18.4%", trendUp: true },
      { rank: 2, name: "美的: 1390.82w", value: "", trend: "22.4%", trendUp: true },
      { rank: 3, name: "万和: 590.82w", value: "", trend: "-22.4%", trendUp: false },
      { rank: 4, name: "林内: 190.82w", value: "", trend: "-12.4%", trendUp: false }
    ],
    interactMain: "万家乐: 390.82w",
    interactTrend: "",
    interactTrendUp: true,
    interactTopLabel: "TOP 4",
    interactRanks: [
      { rank: 1, name: "海尔: 2390.82w", value: "", trend: "18.4%", trendUp: true },
      { rank: 2, name: "美的: 1390.82w", value: "", trend: "22.4%", trendUp: true },
      { rank: 3, name: "万和: 590.82w", value: "", trend: "-22.4%", trendUp: false },
      { rank: 4, name: "林内: 190.82w", value: "", trend: "-12.4%", trendUp: false }
    ],
    fansCount: "590.82w",
    fansTrend: "22.4%",
    fansTrendUp: false,
    assets: [
      { label: "[18-23]占比", value: "2.4% (64.16w)", trend: "1.4%" },
      { label: "[24-30]占比", value: "25% (64.16w)", trend: "12.4%" },
      { label: "[31-40]占比", value: "44% (64.16w)", trend: "12.4%" }
    ]
  },
  {
    id: "tmall",
    name: "天猫",
    iconBg: "#FF0036",
    voiceMain: "",
    voiceTrend: "",
    voiceTrendUp: false,
    voiceRanks: [],
    interactMain: "",
    interactTrend: "",
    interactTrendUp: false,
    interactRanks: [],
    fansCount: "",
    fansTrend: "",
    fansTrendUp: false,
    assets: [
      { label: "", value: "320.82w", trend: "12.4%" }, // Total?
      { label: "[18-23]占比", value: "2.4% (64.16w)", trend: "1.4%" },
      { label: "[24-30]占比", value: "25% (64.16w)", trend: "12.4%" },
      { label: "[31-40]占比", value: "44% (64.16w)", trend: "12.4%" }
    ]
  },
  {
    id: "jd",
    name: "京东",
    iconBg: "#E1251B",
    voiceMain: "",
    voiceTrend: "",
    voiceTrendUp: false,
    voiceRanks: [],
    interactMain: "",
    interactTrend: "",
    interactTrendUp: false,
    interactRanks: [],
    fansCount: "",
    fansTrend: "",
    fansTrendUp: false,
    assets: [
      { label: "", value: "320.82w", trend: "12.4%" },
      { label: "[18-23]占比", value: "2.4% (64.16w)", trend: "1.4%" },
      { label: "[24-30]占比", value: "25% (64.16w)", trend: "12.4%" },
      { label: "[31-40]占比", value: "44% (64.16w)", trend: "12.4%" }
    ]
  }
]);

const getTrendClass = (up: boolean) => (up ? "text-[#52C41A]" : "text-[#D9001B]");
const getTrendArrow = (up: boolean) => (up ? "↑" : "↓");
</script>

<template>
  <div>
    <vxe-table :data="listData" border="none" :show-header="true" align="left">
      <!-- Icon Column -->
      <vxe-column width="60">
        <template #default="{ row }">
          <i class="text-[36px]" :class="['i-svg:' + row.id]" />
        </template>
      </vxe-column>

      <!-- Voice Column -->
      <vxe-column title="全网声量" min-width="250">
        <template #default="{ row }">
          <div class="py-2 text-xs">
            <div v-if="row.voiceMain" class="mb-2">
              <span class="font-bold text-[#333]">{{ row.voiceMain }}</span>
              <span :class="getTrendClass(row.voiceTrendUp)" class="ml-1">
                {{ row.voiceTrend }}
              </span>
              <div
                v-if="row.voiceTopLabel"
                class="inline-block ml-2 bg-[#F5F5F5] text-[#999] px-1 rounded text-[10px]"
              >
                {{ row.voiceTopLabel }}
              </div>
            </div>
            <div
              v-if="row.voiceRanks && row.voiceRanks.length"
              class="flex flex-col gap-1 text-[#666]"
            >
              <div v-for="rank in row.voiceRanks" :key="rank.rank" class="flex items-center gap-1">
                <span class="text-[#999]">No{{ rank.rank }}</span>
                <span>{{ rank.name }}</span>
                <span :class="getTrendClass(rank.trendUp)">
                  {{ getTrendArrow(rank.trendUp) }} {{ rank.trend }}
                </span>
              </div>
            </div>
            <div v-if="!row.voiceMain && !row.voiceRanks.length" class="text-[#999]">--</div>
          </div>
        </template>
      </vxe-column>

      <!-- Interact Column -->
      <vxe-column title="全网互动量" min-width="250">
        <template #default="{ row }">
          <div class="py-2 text-xs">
            <div v-if="row.interactMain" class="mb-2">
              <span class="font-bold text-[#333]">{{ row.interactMain }}</span>
              <div
                v-if="row.interactTopLabel"
                class="inline-block ml-2 bg-[#F5F5F5] text-[#999] px-1 rounded text-[10px]"
              >
                {{ row.interactTopLabel }}
              </div>
            </div>
            <div
              v-if="row.interactRanks && row.interactRanks.length"
              class="flex flex-col gap-1 text-[#666]"
            >
              <div
                v-for="rank in row.interactRanks"
                :key="rank.rank"
                class="flex items-center gap-1"
              >
                <span class="text-[#999]">No{{ rank.rank }}</span>
                <span>{{ rank.name }}</span>
                <span :class="getTrendClass(rank.trendUp)">
                  {{ getTrendArrow(rank.trendUp) }} {{ rank.trend }}
                </span>
              </div>
            </div>
            <div v-if="!row.interactMain && !row.interactRanks.length" class="text-[#999]">--</div>
          </div>
        </template>
      </vxe-column>

      <!-- Fans Column -->
      <vxe-column title="粉丝数" width="150" align="left">
        <template #default="{ row }">
          <div class="py-2 text-xs">
            <div v-if="row.fansCount">
              <span class="font-bold text-[#333]">{{ row.fansCount }}</span>
              <span :class="getTrendClass(row.fansTrendUp)" class="ml-1">
                {{ row.fansTrend }}
              </span>
            </div>
            <div v-else class="text-[#999]">--</div>
          </div>
        </template>
      </vxe-column>

      <!-- Assets Column -->
      <vxe-column title="人群资产" min-width="200">
        <template #default="{ row }">
          <div class="py-2 text-xs">
            <div v-if="row.assets && row.assets.length">
              <div
                v-for="(asset, idx) in row.assets"
                :key="idx"
                class="flex items-center mb-1 last:mb-0"
              >
                <span v-if="asset.label" class="text-[#666]">{{ asset.label }}</span>
                <span class="mx-1 text-[#333] font-medium">{{ asset.value }}</span>
                <span class="text-[#52C41A]">{{ asset.trend ? "↑ " + asset.trend : "" }}</span>
              </div>
            </div>
            <div v-else class="text-[#999]">--</div>
          </div>
        </template>
      </vxe-column>
    </vxe-table>
  </div>
</template>

<style scoped>
:deep(.vxe-header--column) {
  font-weight: normal;
  color: #999;
  background-color: transparent !important;
  border-bottom: 1px solid #f0f0f0 !important;
}

:deep(.vxe-body--column) {
  vertical-align: top !important;
  border-bottom: 1px solid #f0f0f0 !important;
}

:deep(.vxe-table--render-default .vxe-body--row.row--hover) {
  background-color: transparent;
}

:deep(.vxe-table--border-line) {
  display: none;
}
</style>
