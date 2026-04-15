<template>
  <div class="flex-1">
    <p class="color-333333 text-[12px] leading-[18px] mb-[25px]">
      {{ title }}
    </p>
    <div>
      <BulletCharts
        v-for="item in dataList"
        :key="item.title"
        class="mb-[15px] cursor-pointer"
        :title="item.title"
        :amount="item.amount"
        :rate="item.rate"
        :proportion="item.proportion"
        @click="handleClick(item)"
      />
    </div>
  </div>
</template>

<script lang="ts" setup>
import BulletCharts from "./bulletCharts.vue";
type Props = {
  title?: string;
  dataList?: {
    title?: string;
    dict_key?: string;
    amount?: number;
    rate?: number;
    proportion?: string;
  }[];
};
defineOptions({
  name: "SaleBar"
});

const emit = defineEmits<{
  (e: "handleClick", item: { title?: string; dict_key?: string }): void;
}>();

withDefaults(defineProps<Props>(), {
  dataList: () => []
});

const handleClick = (item: { title?: string; dict_key?: string }) => {
  emit("handleClick", item);
};
</script>
