<script setup lang="ts">
import { ref, computed } from "vue";
import { Icon } from "@iconify/vue";
import RankCard, { type RankItem } from "./RankCard.vue";

defineOptions({
  name: "RankCarousel"
});

export interface RankCategory {
  title: string;
  subTitle?: string;
  bgImage?: string;
  list: RankItem[];
  showAvatar?: boolean;
}

const props = withDefaults(
  defineProps<{
    data?: RankCategory[];
    itemsPerPage?: number;
  }>(),
  {
    data: () => [],
    itemsPerPage: 3
  }
);

const carouselRef = ref();
const activeIndex = ref(0);

// Group data into pages
const pages = computed(() => {
  const result = [];
  for (let i = 0; i < props.data.length; i += props.itemsPerPage) {
    result.push(props.data.slice(i, i + props.itemsPerPage));
  }
  return result;
});

const onCarouselChange = (current: number) => {
  activeIndex.value = current;
};

const handlePrev = () => {
  carouselRef.value?.prev();
};

const handleNext = () => {
  carouselRef.value?.next();
};
</script>

<template>
  <div class="rank-carousel-container relative w-full h-full">
    <el-carousel
      ref="carouselRef"
      class="w-full"
      :interval="0"
      arrow="never"
      indicator-position="none"
      height="32.5rem"
      @change="onCarouselChange"
    >
      <el-carousel-item v-for="(pageData, index) in pages" :key="index">
        <div class="flex gap-[13px] h-full w-full">
          <div v-for="(cardData, cIdx) in pageData" :key="cIdx" class="w-1/3">
            <RankCard
              :title="cardData.title"
              :sub-title="cardData.subTitle"
              :bg-image="cardData.bgImage"
              :list="cardData.list"
              :show-avatar="cardData.showAvatar"
            />
          </div>
        </div>
      </el-carousel-item>
    </el-carousel>

    <!-- Custom Navigation Arrows -->
    <button
      v-show="activeIndex > 0"
      class="custom-arrow border-none left-arrow absolute left-[-20px] top-[50%] -translate-y-1/2 w-[40px] h-[40px] flex items-center justify-center rounded-full bg-slate-100 shadow-md hover:bg-slate-200 transition-colors z-20"
      @click="handlePrev"
    >
      <Icon icon="ri:arrow-left-s-line" class="text-xl text-slate-500" />
    </button>
    <button
      v-show="activeIndex < pages.length - 1 && pages.length > 1"
      class="custom-arrow border-none right-arrow absolute right-[-20px] top-[50%] -translate-y-1/2 w-[40px] h-[40px] flex items-center justify-center rounded-full bg-slate-100 shadow-md hover:bg-slate-200 transition-colors z-20"
      @click="handleNext"
    >
      <Icon icon="ri:arrow-right-s-line" class="text-xl text-slate-500" />
    </button>
  </div>
</template>

<style lang="scss" scoped>
::v-deep(.el-carousel__indicators) {
  display: flex !important;
  align-items: center;
  justify-content: center;

  .el-carousel__indicator {
    padding: 12px 4px;

    button {
      width: 8px;
      height: 8px;
      background-color: #d1d5db;
      border-radius: 50%;
      opacity: 1;
    }

    &.is-active button {
      width: 24px;
      background-color: #3b82f6;
      border-radius: 4px;
    }
  }
}
</style>
