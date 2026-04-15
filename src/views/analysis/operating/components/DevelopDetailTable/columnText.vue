<template>
  <div class="flex flex-col items-end" :class="[isBold && 'font-bold']">
    <span
      class="text-[12px] text-[#000] leading-[18px] mb-[5px]"
      :class="{ 'mr-[10px]': isSummary }"
    >
      {{ formatNum(isSummary ? row.total_sum : row.sale_amt, unitType) }}
    </span>
    <span
      class="color-adadad text-[12px] leading-[18px]"
      :class="[growth < 0 ? 'color-d9001b' : 'color-06C913']"
    >
      {{ typeTitle }}：{{ num }}
      <span v-if="isSummary && !isPercent">
        ({{ new Intl.NumberFormat().format(mul(row.total_rate, 100)) }}%)
      </span>
      <span v-if="isFirstRow && !isPercent">
        ({{ new Intl.NumberFormat().format(mul(row.sale_rate, 100)) }}%)
      </span>
    </span>
  </div>
</template>

<script lang="ts" setup>
import { computed } from "vue";
import { mul, formatNum } from "@/utils/caculate";
const props = withDefaults(
  defineProps<{
    row?: any;
    isSummary?: boolean;
    typeTitle?: string;
    isPercent?: boolean;
    isFirstRow?: boolean;
    unitType?: string;
    isBold?: boolean;
  }>(),
  {
    row: {},
    isSummary: false,
    typeTitle: "",
    isPercent: false,
    isFirstRow: false,
    unitType: "万",
    isBold: false
  }
);

const growth = computed(() => {
  if (props.isSummary) {
    return props.row.total_sum - props.row.total_bgt;
  } else if (props.isPercent) {
    return props.row.sale_amt - props.row.sale_bgt;
  } else {
    return props.row.sale_amt - props.row.sale_bgt;
  }
});

const num = computed(() => {
  if (props.isSummary) {
    return props.isPercent
      ? new Intl.NumberFormat().format(mul(props.row.total_rate, 100)) + "%"
      : formatNum(props.row.total_bgt, props.unitType);
  } else {
    return props.isPercent
      ? new Intl.NumberFormat().format(mul(props.row.sale_rate, 100)) + "%"
      : formatNum(props.row.sale_bgt, props.unitType);
  }
});
</script>
