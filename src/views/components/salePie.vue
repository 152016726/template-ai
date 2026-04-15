<template>
  <div class="pie-chart">
    <p class="text-[12px] color-000000 leading-[18px] font-bold mb-[12px]">
      {{ title }}
      <el-tooltip
        v-if="isTooltip"
        effect="light"
        placement="right-end"
        :popper-style="{ padding: '0 0' }"
      >
        <template #content>
          <div class="w-[369px] text-[#555555]">
            <div class="flex justify-between items-center bg-[#FDF2F3] py-[18px] px-[16px]">
              <span class="color-d9001b">线上销售额</span>
              <el-link type="info" href="#" @click.prevent.stop="goToBank">详情></el-link>
            </div>
            <div class="px-[16px] pt-[13px] bg-[#fff]">
              <div class="flex text-[12px] leading-[21px] mb-[12px]">
                <span class="mr-[2px]">指标描述：</span>
                <span class="flex-1 flex flex-wrap">
                  周期内线上渠道出库金额，对应财务口径的含税销售金额
                </span>
              </div>
              <div class="flex text-[12px] leading-[21px] mb-[12px]">
                <span class="mr-[2px]">数据来源：</span>
                <span class="flex-1 flex flex-wrap">
                  线上渠道（天猫商家平台、京东商智、苏宁数据易道、聚水潭、CRM）
                </span>
              </div>
              <div class="flex text-[12px] leading-[21px] mb-[12px]">
                <span class="mr-[2px]">统计口径：</span>
                <div class="flex-1 flex flex-col flex-wrap">
                  <div>
                    <span>
                      <span class="color-adadad">1.</span>
                      计算公式：销售额=∑线上渠道含税销售金额
                    </span>
                  </div>
                  <div>
                    <span>
                      <span class="color-adadad">2.</span>
                      取数范围： ①线上渠道：线上自营（天猫、京东、苏宁）、线上经销（B2B、B2C）、抖音
                    </span>
                  </div>
                  <div>
                    <span>
                      <span class="color-adadad">3.</span>
                      时间筛选：不同渠道取不同时间判断（付款时间/发货时间/开票时间）
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </template>
        <i class="i-svg:prompt color-adadad" />
      </el-tooltip>
    </p>
    <div class="flex items-center">
      <div class="w-[180px] h-[180px]">
        <ProgressCharts
          :title="subTitle"
          :rate="rate"
          :actual_value="actual"
          :target_value="target"
          :isPercent="isPercent"
        />
      </div>
      <div class="ml-[20px]">
        <p class="text-[12px] color-000000 leading-[18px] font-bold mb-[5px]">
          {{ subTitle }}
        </p>
        <p class="text-[21px] color-000000 leading-[30px] font-bold mb-[8px]">
          {{ amt }}
        </p>
        <div class="flex items-center justify-between mb-[5px] w-[100px]">
          <span class="color-adadad text-[12px] leading-[18px]">同比</span>
          <span
            class="text-[12px] leading-[18px]"
            :class="[growth < 0 ? 'color-d9001b' : 'color-06C913']"
          >
            {{ new Intl.NumberFormat().format(mul(growth, 100)) }}%
          </span>
        </div>
        <div v-if="chain" class="flex items-center justify-between w-[100px]">
          <span class="color-adadad text-[12px] leading-[18px]">环比</span>
          <span class="color-d9001b text-[12px] leading-[18px]">{{ chain }}%</span>
        </div>
        <div v-if="actual_profit" class="flex items-center justify-between w-[100px]">
          <span class="color-adadad text-[12px] leading-[18px]">利润额</span>
          <span class="color-adadad text-[12px] leading-[18px]">
            {{ formatNum(actual_profit) }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import ProgressCharts from "./progressCharts.vue";
import { mul, formatNum } from "@/utils/caculate";
import { useRouter } from "vue-router";

const router = useRouter();
defineOptions({
  name: "SalePie"
});

type Props = {
  title?: string; // 标题
  subTitle?: string; // 子标题
  rate?: number | any; // 销售达成占比
  growth?: number | any; // 同比
  chain?: number | any; // 环比
  amt?: string; // 总额
  actual_profit?: number | any; // 利润额
  target: number | any;
  actual: number | any;
  isPercent?: boolean;
  isTooltip?: boolean;
};

withDefaults(defineProps<Props>(), {
  title: "天猫销售额",
  subTitle: "销售达成",
  rate: 0,
  growth: 0,
  chain: 0,
  amt: "0",
  actual_profit: 0,
  isPercent: false,
  isTooltip: false
});

const goToBank = () => {
  router.push("/bank/dataBank");
};
</script>
