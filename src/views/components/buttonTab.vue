<template>
  <el-radio-group v-model="tabPosition" class="button-tab bg-[#f2f2f2] flex p-[1.5px]">
    <el-radio-button
      v-for="value in source"
      :key="value.value"
      :label="value.value"
      class="color-F2F2F2 p-[1.5px] inline-flex"
    >
      {{ value.label }}
    </el-radio-button>
  </el-radio-group>
</template>

<script lang="ts" setup>
import { useVModel } from "@vueuse/core";
defineOptions({
  name: "ButtonTab"
});

const props = withDefaults(
  defineProps<{
    value?: string;
    source?: { label: string; value: string }[];
  }>(),
  {
    value: "",
    source: () => [
      {
        label: "top",
        value: "top"
      },
      {
        label: "right",
        value: "right"
      },
      {
        label: "bottom",
        value: "bottom"
      },
      {
        label: "left",
        value: "left"
      }
    ]
  }
);

const emit = defineEmits<{
  (e: "update:value", value: string): void;
}>();
const tabPosition = useVModel(props, "value", emit);
</script>

<style lang="scss" scoped>
.button-tab {
  :deep(.el-radio-button__inner) {
    height: 26px;
    padding: 0 12px;
    font-size: 12px;
    line-height: 26px;
    color: rgb(78 89 105);
    background-color: rgb(242 243 245);
    border: none;
    border-radius: 2px;

    &:hover {
      color: $main-color;
      background-color: #fff;
      box-shadow: none;
    }
  }

  :deep(.el-radio-button) {
    &.is-active {
      .el-radio-button__inner {
        color: $main-color;
        background-color: #fff;
        box-shadow: none;
      }
    }
  }
}
</style>
