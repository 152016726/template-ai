<template>
  <div
    v-for="value in dataList"
    :key="value.link"
    class="route-list-item mr-[10px] text-[16px] text-[#000]"
    :class="{ active: isActive(value.link) }"
    @click="goToLink(value.link)"
  >
    <span>{{ value.name }}</span>
  </div>
</template>
<script lang="ts" setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import route from "@/router";

const dataList = ref([
  {
    link: "/businessSheet",
    name: "经营驾驶舱"
  },
  {
    link: "/brandSheet",
    name: "营销驾驶舱"
  },
  {
    link: 4,
    name: "供应驾驶舱"
  },
  {
    link: 5,
    name: "产研驾驶舱"
  }
]);

const router = useRouter();

const goToLink = link => {
  const { fullPath } = route.currentRoute.value;
  if (fullPath === link) return;
  router.push(link);
};

const isActive = link => {
  const { fullPath } = route.currentRoute.value;
  return fullPath === link;
};
</script>

<style lang="scss" scoped>
.route-list-item {
  height: 48px;
  line-height: 48px;
  cursor: pointer;

  &:hover,
  &.active {
    color: $main-color;
  }
}
</style>
