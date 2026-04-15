<template>
  <ul>
    <li class="flex flex-col justify-center text-[12px] leading-[32px]">
      <div class="flex items-center color-adadad">
        <div class="count w-[80px] text-left" />
        <div class="sale w-[165px] text-right">销售金额</div>
        <div class="sku w-[165px] text-right">SKU数量</div>
        <div class="contribute w-[60px] text-right">贡献占比</div>
      </div>
      <div class="flex items-center border-bottom">
        <div class="count w-[80px] text-left pl-[12px]">
          <span class="font-bold">合计</span>
        </div>
        <div class="sale w-[165px] flex items-center justify-end">
          <span class="font-bold">
            1231万
            <!-- {{ formatNum(cardItem.sales_amt) }} -->
          </span>
          <span class="flex items-center color-06C913">
            <!-- :class="[
                cardItem.yoy_growth > 0 ? 'color-06C913' : 'color-d9001b'
              ]" -->
            <span class="ml-[4px] color-adadad">同比：</span>
            <span class="inline-flex w-[40px] justify-end">
              123
              <!-- {{ new Intl.NumberFormat().format(mul(cardItem.yoy_growth, 100)) }} -->
              %
            </span>
            <i class="text-[12px] ml-[4px] i-svg:data-up" />

            <!-- :class="[
                  cardItem.yoy_growth > 0 ? 'i-svg:data-up' : 'i-svg:data-down'
                ]" -->
          </span>
        </div>
        <div class="sku w-[165px] flex items-center justify-end">
          <span class="font-bold">
            484
            <!-- {{ formatNum(cardItem.sales_amt) }} -->
          </span>
          <span class="flex items-center color-06C913">
            <!-- :class="[
                cardItem.yoy_growth > 0 ? 'color-06C913' : 'color-d9001b'
              ]" -->
            <span class="ml-[4px] color-adadad">同比：</span>
            <span class="inline-flex w-[40px] justify-end">
              123
              <!-- {{ new Intl.NumberFormat().format(mul(cardItem.yoy_growth, 100)) }} -->
              %
            </span>
            <i class="text-[12px] ml-[4px] i-svg:data-up" />

            <!-- :class="[
                  cardItem.yoy_growth > 0 ? 'i-svg:data-up' : 'i-svg:data-down'
                ]" -->
          </span>
        </div>
        <div class="contribute w-[60px] text-right">
          <span class="font-bold">100%</span>
        </div>
      </div>
      <div v-for="item in dataList" :key="item.count" class="flex items-center border-bottom">
        <div class="count w-[80px] text-left">
          <i
            class="w-[8px] h-[8px] inline-flex mr-[4px]"
            :style="{ backgroundColor: item.color }"
          />
          <span>{{ item.count }}</span>
        </div>
        <div class="sale w-[165px] flex justify-end">
          <span>
            {{ formatNum(item.sale) }}
          </span>
          <span
            class="flex items-center"
            :class="[item.sale > 0 ? 'color-06C913' : 'color-d9001b']"
          >
            <span class="ml-[4px] color-adadad">同比：</span>
            <span class="inline-flex w-[40px] justify-end">
              5
              <!-- {{ new Intl.NumberFormat().format(mul(cardItem.yoy_growth, 100)) }} -->
              %
            </span>
            <i class="text-[12px] ml-[4px] i-svg:data-up" />

            <!-- :class="[
                  cardItem.yoy_growth > 0 ? 'i-svg:data-up' : 'i-svg:data-down'
                ]" -->
          </span>
        </div>
        <div class="sku w-[165px] justify-end flex items-center">
          <span>
            {{ formatNum(item.sale) }}
          </span>
          <span
            class="flex items-center"
            :class="[item.sale > 0 ? 'color-06C913' : 'color-d9001b']"
          >
            <span class="ml-[4px] color-adadad">同比：</span>
            <span class="inline-flex w-[40px] justify-end">
              5
              <!-- {{ new Intl.NumberFormat().format(mul(cardItem.yoy_growth, 100)) }} -->
              %
            </span>
            <i class="text-[12px] ml-[4px] i-svg:data-up" />

            <!-- :class="[
                  cardItem.yoy_growth > 0 ? 'i-svg:data-up' : 'i-svg:data-down'
                ]" -->
          </span>
        </div>
        <div class="contribute w-[60px] text-right">
          <span>{{ item.contribute }}</span>
        </div>
      </div>
    </li>
  </ul>
</template>

<script lang="ts" setup>
import { formatNum, mul } from "@/utils/caculate";
type Props = {
  dataList?: any[];
};

const props = withDefaults(defineProps<Props>(), {
  dataList: () => [
    {
      count: "战略品项",
      sale: 1231131,
      sku: "484",
      color: "#449AFF",
      contribute: "100%"
    },
    {
      count: "一级操盘",
      sale: 1231131,
      sku: "484",
      color: "#72DEB3",
      contribute: "100%"
    },
    {
      count: "新品类操盘",
      sale: 1231131,
      sku: "484",
      color: "#F39F6F",
      contribute: "100%"
    }
  ]
});
</script>

<style lang="scss" scoped>
.border-bottom {
  border-bottom: 1px solid #adadad;
}
</style>
