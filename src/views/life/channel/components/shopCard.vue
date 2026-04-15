<template>
  <div
    class="shop-card p-[15px] cursor-pointer min-w-[260px] bg-[#fff] rounded-[4px]"
    :class="{ 'is-active': isActive }"
    @click="currentCardClick"
  >
    <div class="flex items-center justify-between">
      <div class="flex items-center">
        <span class="color-333333 text-[14px] mr-[12px]">{{ cardItem.product_cycle }}</span>
      </div>
    </div>
    <div class="pt-[12px] pb-[12px]">
      <p class="color-333333 text-[21px] h-[21px] leading-[21px] mb-[8px]">
        {{ formatNum(cardItem.tot_cnt, unitType) }}
        <span class="text-[12px] ml-[10px]">
          {{ formatColumnNum(cardItem.sale_amt, "万元") }}
        </span>
      </p>
      <div class="text-[12px] h-[16px] flex">
        <span
          class="mr-[23px] flex items-center"
          :class="[cardItem.tot_cnt_yoy > 0 ? 'color-06C913' : 'color-d9001b']"
        >
          <span class="color-adadad">同比：</span>
          <span>{{ new Intl.NumberFormat().format(mul(cardItem.tot_cnt_yoy, 100)) }}%</span>
          <i
            class="text-[12px] ml-[2px]"
            :class="[cardItem.tot_cnt_yoy > 0 ? 'i-svg:data-up' : 'i-svg:data-down']"
          />
        </span>
        <span>
          <span class="color-adadad">环比：</span>
          <span>{{ mul(cardItem.tot_cnt_mom, 100) }}%</span>
        </span>
      </div>
    </div>
    <div class="h-[1px] bg-[#f2f2f2] mb-[12px]" />
    <div class="color-adadad w-full flex items-center text-[12px] h-[16px]">
      <span class="mr-[8px] text-[12px]">
        超净货盘：
        <span class="color-333333">{{ formatNum(cardItem.cnt_cjhp, "") }}</span>
      </span>
      <span class="mr-[8px] text-[12px]">
        其他战略品项：
        <span class="color-333333">{{ formatNum(cardItem.cnt_qtzlpx, "") }}</span>
      </span>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useVModel } from "@vueuse/core";
import { mul, formatNum, formatColumnNum } from "@/utils/caculate";
import { useMessage } from "@/hooks/useMessage";
import { setBarLineColor } from "@/utils/tools/validate";
import { useRouter } from "vue-router";

const router = useRouter();
defineOptions({
  name: "ShopCard"
});

const { createNotification } = useMessage();

type Props = {
  isActive?: boolean;
  card?: string;
  cardItem?: any;
  tab?: string;
  unitType?: string;
};

const props = withDefaults(defineProps<Props>(), {
  isActive: false,
  card: "",
  cardItem: {},
  unitType: ""
});

const emit = defineEmits<{
  (e: "update:card", value: string): void;
}>();

const currentCard = useVModel(props, "card", emit);

// 多次点击可清空当前选中值
const currentCardClick = () => {
  if (currentCard.value === props.cardItem.product_cycle) {
    currentCard.value = "";
  } else {
    currentCard.value = props.cardItem.product_cycle;
  }
};
</script>

<style lang="scss" scoped>
.shop-card {
  border: 1px solid #f2f2f2;

  &.is-active {
    border-color: $main-color;

    .item-btn {
      color: #fff;
      background-color: $main-color;
    }
  }

  .el-progress {
    --el-border-color-lighter: #f2f2f2;

    width: 100%;

    :deep() {
      .el-progress-bar__outer,
      .el-progress-bar__inner {
        border-radius: 0;
      }

      .el-progress__text {
        margin-left: 12px;
        text-align: right;
      }
    }
  }
}
</style>
