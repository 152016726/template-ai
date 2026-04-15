<template>
  <div class="flex items-center flex-wrap pb-[15px]">
    <div
      v-for="(item, index) in incomeTagList"
      :key="index"
      class="text-[12px] leading-none py-[8px] px-4.5 rounded-[20px] cursor-pointer mr-2 transition-colors duration-200"
      :class="
        tagTab === item
          ? 'text-white bg-[#F53F3F]'
          : 'text-[#646A73] bg-[#F5F6F7] hover:bg-[#EBEDF0]'
      "
      @click="tagTab = item"
    >
      {{ item }}
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from "vue";
import { useVModel } from "@vueuse/core";

const props = defineProps<{
  value: string;
  incomeTagList: string[];
}>();

const tagTab = useVModel(props, "value");

const emit = defineEmits<{
  (e: "update:value", value: string): void;
}>();
</script>

<!-- <style lang="scss" scoped></style> -->
