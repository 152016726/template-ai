<template>
  <div class="pl-[14px] pt-[14px] pr-[14px] pb-[24px] bg-[#fff] rounded-lg">
    <div class="flex items-center justify-between">
      <span class="text-[16px] color-[#000] font-bold">产品线经营概览</span>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from "vue";

const visible = ref(false);
</script>

<style lang="scss" scoped>
.btn {
  height: 40px;
  padding: 10px 14px;
  line-height: 20px;
  background: rgb(138 138 138 / 5%);
  border-radius: 50px;
  box-shadow: 0 2px 5px rgb(176 176 176 / 25%);

  &:hover {
    border-color: rgb(220 223 230);
  }
}

.warnings {
  height: 40px;
  padding: 3px 9px;
  line-height: 34px;
  background: rgb(138 138 138 / 5%);
  border-radius: 50px;
  box-shadow: 0 2px 5px rgb(176 176 176 / 25%);

  &:hover {
    border-color: rgb(220 223 230);
  }
}
</style>
