<template>
  <div class="flex justify-between items-center">
    <p class="color-333333 text-[12px] leading-[18px]">
      销售额利润分析
      <i class="color-adadad">(气泡大小代表销售量)</i>
    </p>
    <el-link type="primary">单品利润分析></el-link>
  </div>
  <Scatter />
</template>

<script lang="ts" setup>
import Scatter from "./scatter.vue";
</script>
<!-- <style lang="scss" scoped></style> -->
