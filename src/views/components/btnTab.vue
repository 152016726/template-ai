<template>
  <el-radio-group v-model="tabPosition" class="button-tab">
    <el-radio-button
      v-for="value in source"
      :key="value.value"
      :label="value.value"
      class="color-F2F2F2"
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
  padding: 2px;
  background-color: #f5f6f7;
  border-radius: 4px;

  :deep(.el-radio-button__inner) {
    min-width: 60px;
    height: 28px;
    padding: 0 16px;
    font-size: 14px;
    line-height: 28px;
    color: #646a73;
    background-color: transparent;
    border: none;
    border-radius: 4px;
    box-shadow: none;

    &:hover {
      color: $main-color;
    }
  }

  :deep(.el-radio-button) {
    margin-right: 2px;

    &:last-child {
      margin-right: 0;
    }

    &.is-active {
      .el-radio-button__inner {
        font-weight: 500;
        color: $main-color;
        background-color: #fff;
        box-shadow: 0 1px 3px rgb(0 0 0 / 5%);
      }
    }
  }
}
</style>
