<template>
  <div class="inline-flex items-center" :class="[isBold && 'font-bold']">
    <span class="text-[12px] color-333333">{{ row[keyName] }}</span>
  </div>
</template>

<script lang="ts" setup>
withDefaults(
  defineProps<{
    row?: any;
    keyName?: string;
    isBold?: boolean;
  }>(),
  {
    row: {},
    keyName: "category",
    isBold: false
  }
);
</script>
