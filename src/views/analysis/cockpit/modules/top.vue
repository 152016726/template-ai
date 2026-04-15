<template>
  <div class="bg-white px-[24px] pb-[36px] relative">
    <div
      class="animate overflow-hidden flex-wrap flex flex-row gap-[12px] w-[100%]"
      :class="{ 'h-[450px]': !isExpand }"
    >
      <div class="flex gap-[12px] flex-wrap items-end w-[100%]">
        <TopColumn :title="marketOpts.title" :dataList="marketOpts.dataList" />
        <TopColumn :title="supplyOpts.title" :dataList="supplyOpts.dataList" />
        <TopColumn :title="productOpts.title" :dataList="productOpts.dataList" />
        <TopColumn :title="brandOpts.title" :dataList="brandOpts.dataList" />
        <TopColumn :title="operationsOpts.title" :dataList="operationsOpts.dataList" />
      </div>
    </div>
    <div
      class="cursor-pointer absolute bottom-0 left-0 flex items-center justify-center w-[100%]"
      @click="toggleExpand"
    >
      <i class="text-[32px]" :class="!isExpand ? 'i-svg:expand-down' : 'i-svg:expand-up'" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from "vue";
import TopColumn from "@/views/analysis/components/topColumn.vue";

defineOptions({
  name: "AnalysisCockpitTop"
});

type Prop = {
  opts?: {
    tab: string;
    month: string;
    dateRange: string[];
  };
};

const props = defineProps<Prop>();

const isExpand = ref(false);

const toggleExpand = () => {
  isExpand.value = !isExpand.value;
};

const marketOpts = ref({
  title: "市场突破",
  dataList: [
    {
      title: "营业收入",
      value: 123123,
      yoy_growth: 12,
      channel_share: 12,
      sales_tgt: 123123,
      sales_gap: 123123
    },
    {
      title: "净利润",
      value: 123123,
      yoy_growth: 12,
      channel_share: 12,
      sales_tgt: 123123,
      sales_gap: 123123
    },
    {
      title: "核心渠道建设完成率",
      value: 123123,
      yoy_growth: 12,
      channel_share: 12,
      sales_tgt: 123123,
      sales_gap: 123123
    }
  ]
});

const supplyOpts = ref({
  title: "供应链效率提升",
  dataList: [
    {
      title: "全渠道存货周转次数",
      value: 123123,
      yoy_growth: 12,
      channel_share: 12,
      sales_tgt: 123123,
      sales_gap: 123123
    },
    {
      title: "订单履约交期",
      value: 123123,
      yoy_growth: 12,
      channel_share: 12,
      sales_tgt: 123123,
      sales_gap: 123123
    }
  ]
});

const productOpts = ref({
  title: "产品领先",
  dataList: [
    {
      title: "战略操盘销售达成率",
      value: 123123,
      yoy_growth: 12,
      channel_share: 12,
      sales_tgt: 123123,
      sales_gap: 123123
    },
    {
      title: "一级操盘销售达成率",
      value: 123123,
      yoy_growth: 12,
      channel_share: 12,
      sales_tgt: 123123,
      sales_gap: 123123
    },
    {
      title: "差异化技术打造个数",
      value: 123123,
      yoy_growth: 12,
      channel_share: 12,
      sales_tgt: 123123,
      sales_gap: 123123
    },
    {
      title: "单个SKU贡献",
      value: 123123,
      yoy_growth: 12,
      channel_share: 12,
      sales_tgt: 123123,
      sales_gap: 123123
    },
    {
      title: "市场故障率",
      value: 123123,
      yoy_growth: 12,
      channel_share: 12,
      sales_tgt: 123123,
      sales_gap: 123123
    },
    {
      title: "TOP质量问题攻关完成",
      value: 123123,
      yoy_growth: 12,
      channel_share: 12,
      sales_tgt: 123123,
      sales_gap: 123123
    }
  ]
});

const brandOpts = ref({
  title: "品牌升级",
  dataList: [
    {
      title: "中高端产品销售增长率",
      value: 123123,
      yoy_growth: 12,
      channel_share: 12,
      sales_tgt: 123123,
      sales_gap: 123123
    },
    {
      title: "品牌声量",
      value: 123123,
      yoy_growth: 12,
      channel_share: 12,
      sales_tgt: 123123,
      sales_gap: 123123
    }
  ]
});

const operationsOpts = ref({
  title: "卓越运营",
  dataList: [
    {
      title: "经营活动净现金流",
      value: 123123,
      yoy_growth: 12,
      channel_share: 12,
      sales_tgt: 123123,
      sales_gap: 123123
    },
    {
      title: "应收账款管理质量",
      value: 123123,
      yoy_growth: 12,
      channel_share: 12,
      sales_tgt: 123123,
      sales_gap: 123123
    },
    {
      title: "成本费用率",
      value: 123123,
      yoy_growth: 12,
      channel_share: 12,
      sales_tgt: 123123,
      sales_gap: 123123
    },
    {
      title: "流程变革项目达成率",
      value: 123123,
      yoy_growth: 12,
      channel_share: 12,
      sales_tgt: 123123,
      sales_gap: 123123
    }
  ]
});
</script>

<style lang="scss" scoped>
.animate {
  transition: all 0.5s;
}
</style>
