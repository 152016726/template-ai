<template>
  <div
    v-if="cardItem.sales_amt"
    class="shop-card p-[15px] cursor-pointer min-w-[280px]"
    :class="{ 'is-active': isActive }"
    @click="currentCardClick"
  >
    <div class="flex items-center justify-between">
      <div class="flex items-center">
        <span class="color-333333 text-[14px] mr-[12px]">{{ cardItem.dict_value }}</span>
        <div class="flex items-center">
          <el-tooltip effect="dark" placement="right" raw-content>
            <template #content>
              <div>
                <div class="flex items-center justify-between mb-[2px]">
                  <span>季累销售：</span>
                  <span>{{ formatNum(cardItem.quarter_amt, unitType) }}</span>
                </div>
                <div class="flex items-center justify-between mb-[2px]">
                  <span class="mr-[20px]">季累目标：</span>
                  <span>{{ formatNum(cardItem.quarter_tgt, unitType) }}</span>
                </div>
                <div class="flex items-center justify-between">
                  <span>同比：</span>
                  <span>
                    {{ new Intl.NumberFormat().format(mul(cardItem.quarter_rate, 100)) }}%
                  </span>
                </div>
              </div>
            </template>
            <div
              class="item-btn w-[24px] h-[24px] text-[12px] flex items-center justify-center rounded-[5px] mr-[6px] border-[1px] border-solid border-[#D90010] color-d9001b"
            >
              季
            </div>
          </el-tooltip>
          <el-tooltip effect="dark" placement="right" raw-content>
            <template #content>
              <div>
                <div class="flex items-center justify-between mb-[2px]">
                  <span>年累销售：</span>
                  <span>{{ formatNum(cardItem.year_amt, unitType) }}</span>
                </div>
                <div class="flex items-center justify-between mb-[2px]">
                  <span class="mr-[20px]">年累目标：</span>
                  <span>{{ formatNum(cardItem.year_tgt, unitType) }}</span>
                </div>
                <div class="flex items-center justify-between">
                  <span>同比：</span>
                  <span>{{ new Intl.NumberFormat().format(mul(cardItem.year_rate, 100)) }}%</span>
                </div>
              </div>
            </template>
            <div
              class="item-btn w-[24px] h-[24px] text-[12px] flex items-center justify-center rounded-[5px] border-[1px] border-solid border-[#D90010] color-d9001b"
            >
              年
            </div>
          </el-tooltip>
        </div>
      </div>
      <el-link :type="cardItem.dict_value === '线上' ? 'primary' : 'info'" @click="shopLinkClick">
        {{ tab || "店铺" }}详情>
      </el-link>
    </div>
    <div class="pt-[13px] pb-[23px]">
      <p class="color-333333 text-[21px] h-[27px] mb-[8px]">
        {{ formatNum(cardItem.sales_amt, unitType) }}
      </p>
      <div class="text-[12px] h-[16px] flex">
        <span
          class="mr-[23px] flex items-center"
          :class="[cardItem.yoy_growth > 0 ? 'color-06C913' : 'color-d9001b']"
        >
          <span class="color-adadad">同比：</span>
          <span>{{ new Intl.NumberFormat().format(mul(cardItem.yoy_growth, 100)) }}%</span>
          <i
            class="text-[12px] ml-[2px]"
            :class="[cardItem.yoy_growth > 0 ? 'i-svg:data-up' : 'i-svg:data-down']"
          />
        </span>
        <span>
          <span class="color-adadad">内占比：</span>
          <span>{{ mul(cardItem.channel_share, 100) }}%</span>
        </span>
      </div>
    </div>
    <el-progress
      class="mb-[10px]"
      :percentage="mul(cardItem.ach_rate, 100)"
      :color="setBarLineColor"
      :stroke-width="7"
      :stroke-linecap="'square'"
    />
    <div class="color-adadad w-full flex items-center text-[12px] h-[16px]">
      <span class="mr-[12px]">
        预算目标：
        <span class="color-333333">{{ formatNum(cardItem.sales_tgt, unitType) }}</span>
      </span>
      <span>
        缺口：
        <span class="color-333333">{{ formatNum(cardItem.sales_gap, unitType) }}</span>
      </span>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useVModel } from "@vueuse/core";
import { mul, formatNum } from "@/utils/caculate";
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
  unitType: "万"
});

const emit = defineEmits<{
  (e: "update:card", value: string): void;
}>();

const currentCard = useVModel(props, "card", emit);
const shopLinkClick = (e: MouseEvent) => {
  e.preventDefault();
  if (props.cardItem.dict_value === "线上") {
    router.push("/sales/online");
  } else {
    createNotification({
      type: "warning",
      message: "店铺详情暂未开放"
    });
  }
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
