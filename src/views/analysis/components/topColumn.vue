<template>
  <div v-for="(item, index) in props.dataList" :key="index" class="size">
    <p v-if="!index" class="text-[16px] color-333333 pt-[14px] pb-[16px]">
      {{ props.title }}
    </p>
    <DataCard :cardItem="item" />
  </div>
</template>

<script lang="ts" setup>
import DataCard from "./dataCard.vue";
defineOptions({
  name: "AnalysisMarketingTopColumn"
});

type Props = {
  title: string;
  dataList: any[];
};

const props = defineProps<Props>();
</script>

<style lang="scss" scoped>
.size {
  --width-a: calc(100% - 48px);

  width: calc(var(--width-a) / 5);
}
</style>
