<template>
  <div class="data-bank">
    <Top />
    <Content />
  </div>
</template>

<script setup lang="ts">
import Content from "./modules/content/index.vue";
import Top from "./modules/top/index.vue";

defineOptions({ name: "DataBank" });
</script>

<style scoped lang="scss">
.data-bank {
  padding: 15px;
}
</style>
