<script setup lang="ts">
import MenuFold from "@iconify-icons/ri/menu-fold-fill";
import MenuUnfold from "@iconify-icons/ri/menu-unfold-fill";
import { onMounted, ref } from "vue";

import Personal from "@/assets/header_nav_icon/Personal.svg?component";
import { useRenderIcon } from "@/components/ReIcon/src/hooks";
</script>

<template>
  <div class="box">
    <div class="icon">
      <component :is="useRenderIcon(Personal)" class="icon" />
    </div>

    <a class="text">个人工作台</a>
  </div>
</template>

<style lang="scss" scoped>
.box {
  float: left;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 50px;
  padding-right: 10px;
  padding-left: 10px;
  margin-right: 8px;
  cursor: pointer;

  &:hover {
    background-color: #f6f6f6;
  }

  .icon {
    display: flex;
  }

  .text {
    display: flex;
    align-items: center;
    justify-content: center;
    margin-left: 8px;
    font-size: 14px;
    font-weight: 400;
    color: var(--el-text-color-regular);
    transition: var(--el-transition-color);
  }
}
</style>
