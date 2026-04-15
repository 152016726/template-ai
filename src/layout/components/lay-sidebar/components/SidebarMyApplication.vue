<script setup lang="ts">
import MenuFold from "@iconify-icons/ri/menu-fold-fill";
import MenuUnfold from "@iconify-icons/ri/menu-unfold-fill";
import { onMounted, ref } from "vue";

import App from "@/assets/header_nav_icon/App.svg?component";

import { useRenderIcon } from "@/components/ReIcon/src/hooks";
import LaySearch from "@/layout/components/lay-search/index.vue";
</script>

<template>
  <div class="box">
    <lay-search>
      <div class="flex items-center">
        <div class="icon">
          <component :is="useRenderIcon(App)" class="icon" />
        </div>
        <a class="text" href="#" @click.prevent>我的应用</a>
      </div>
    </lay-search>
  </div>
</template>

<style lang="scss" scoped>
.box {
  float: left;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 50px;
  padding-right: 8px;
  padding-left: 8px;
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
