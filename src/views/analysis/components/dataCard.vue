<template>
  <div
    class="shop-card py-[12px] pl-[14px] cursor-pointer"
    :class="[isActive && 'is-active', cardItem.ach_rate < 1 ? 'bg-red' : 'bg-green']"
    @click="currentCardClick"
  >
    <div class="flex items-center justify-between">
      <div class="flex-1 flex items-center">
        <span class="color-333333 text-[14px] mr-[7px] max-w-[150px] single-line">
          {{ cardItem.target_name }}
        </span>
        <!--        <i class="i-svg:star" />-->
      </div>
      <div
        class="w-[60px] h-[26px] flex items-center justify-center"
        :class="[cardItem.ach_rate < 1 ? 'bg-[#D9001B]' : 'bg-[#06C913]']"
      >
        <span class="text-[12px] text-white">
          {{ cardItem.ach_rate < 1 ? "未达成" : "达成" }}
        </span>
      </div>
    </div>
    <div class="pt-[8px] pb-[18px]">
      <p class="color-333333 text-[21px] h-[27px] mb-[8px]">
        {{ formatColumnNum(cardItem.sale_amt, cardItem.unit_one) }}
      </p>
      <div
        v-if="
          !cardItem.display_key?.includes('yoy_growth') ||
          !cardItem.display_key?.includes('mom_growth')
        "
        class="color-adadad text-[12px] h-[16px]"
      >
        <span v-if="!cardItem.display_key?.includes('yoy_growth')" class="mr-[23px]">
          同比：
          <span>{{ formatColumnNum(cardItem.yoy_growth, cardItem.unit_two) }}</span>
        </span>
        <span v-if="!cardItem.display_key?.includes('mom_growth')">
          环比：
          <span>{{ formatColumnNum(cardItem.mom_growth, cardItem.unit_two) }}</span>
        </span>
      </div>
      <div
        v-if="!cardItem.display_key?.includes('finish_amt')"
        class="color-adadad text-[12px] h-[16px]"
      >
        <span>
          完成销售量：
          <span>{{ formatColumnNum(cardItem.finish_amt, cardItem.unit_two) }}</span>
        </span>
      </div>
    </div>
    <el-progress
      class="mb-[10px] mr-[5px]"
      :percentage="mul(cardItem.ach_rate, 100)"
      :color="setBarLineColor"
      :stroke-width="7"
      :stroke-linecap="'square'"
    />
    <div class="color-adadad w-full flex items-center text-[12px] h-[16px]">
      <span class="mr-[14px]">
        预算目标：
        <span class="color-333333 inline-flex min-w-[60px] single-line">
          {{ formatColumnNum(cardItem.sale_tgt, cardItem.unit_three) }}
        </span>
      </span>
      <span>
        缺口：
        <span class="color-333333">
          {{ formatColumnNum(cardItem.sale_gap, cardItem.unit_three) }}
        </span>
      </span>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useVModel } from "@vueuse/core";
import { useMessage } from "@/hooks/useMessage";
import { formatColumnNum, mul } from "@/utils/caculate";
import { setBarLineColor } from "@/utils/tools/validate";

defineOptions({
  name: "dataCard"
});

const { createNotification } = useMessage();

type Props = {
  isActive?: boolean;
  card?: string;
  cardItem?: any;
};

const props = withDefaults(defineProps<Props>(), {
  isActive: false,
  card: "",
  cardItem: {}
});

const emit = defineEmits<{
  (e: "update:card", value: string): void;
}>();

const currentCard = useVModel(props, "card", emit);
const shopLinkClick = (e: MouseEvent) => {
  e.preventDefault();
  createNotification({
    type: "warning",
    message: "店铺详情暂未开放"
  });
};

// 多次点击可清空当前选中值
const currentCardClick = () => {
  if (currentCard.value === props.cardItem.dict_key) {
    currentCard.value = "";
  } else {
    currentCard.value = props.cardItem.dict_key;
  }
};
</script>

<style lang="scss" scoped>
.shop-card {
  border: 1px solid #f2f2f2;

  &.bg-red {
    background: rgb(217 0 27 / 4%);
  }

  &.bg-green {
    background: rgb(6 201 19 / 4%);
  }

  &.is-active {
    border-color: $main-color;

    .item-btn {
      color: #fff;
      background-color: $main-color;
    }
  }

  .el-progress {
    --el-border-color-lighter: #f2f2f2;

    :deep() {
      .el-progress-bar__outer,
      .el-progress-bar__inner {
        border-radius: 0;
      }

      .el-progress__text {
        margin-left: 12px;
        font-size: 12px !important;
      }
    }
  }
}
</style>
