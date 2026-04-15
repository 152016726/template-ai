<template>
  <router-view />
</template>

<script setup lang="ts">
/**
 * ParentView 组件 - 用于多级菜单的父级占位
 * 对应 RuoYi 后端返回的 component="ParentView" 路由
 */
defineOptions({ name: "ParentView" });
</script>
