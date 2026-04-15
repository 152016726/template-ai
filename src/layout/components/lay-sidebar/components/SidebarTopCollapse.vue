<script setup lang="ts">
import MenuFold from "@iconify-icons/ri/menu-fold-fill";
import MenuUnfold from "@iconify-icons/ri/menu-unfold-fill";
import { onMounted, ref } from "vue";

import MenuFoldSvg from "@/assets/header_nav_icon/MenuFold.svg?component";
import { useRenderIcon } from "@/components/ReIcon/src/hooks";

interface Props {
  isActive?: boolean;
}

withDefaults(defineProps<Props>(), {
  isActive: false
});

const emit = defineEmits<{
  (e: "toggleClick"): void;
}>();

const toggleClick = () => {
  emit("toggleClick");
};
</script>

<template>
  <div
    class="px-3 mr-1 navbar-bg-hover MenuFold"
    :title="isActive ? '点击折叠' : '点击展开'"
    @click="toggleClick"
  >
    <!-- <IconifyIconOffline
      :icon="isActive ? MenuFold : MenuFold"
      class="inline-block align-middle hover:text-primary dark:hover:!text-white"
    /> -->
    <component :is="useRenderIcon(MenuFoldSvg)" class="MenuFoldIcon" />
  </div>
</template>

<style lang="scss" scoped>
.MenuFold {
  display: flex;
  align-items: center;
  justify-content: center;

  .MenuFoldIcon {
    display: block;
    width: 24px;
  }
}
</style>
