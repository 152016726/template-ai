<template>
  <div class="tab-menu">
    <div
      v-for="(item, index) in normalizedTabs"
      :key="index"
      class="tab-item"
      :class="{ active: modelValue === item.name, disabled: disableItems.includes(item.name) }"
      @click="!disableItems.includes(item.name) && handleTabClick(item.name)"
    >
      {{ item.label }}
      <div v-if="modelValue === item.name" class="active-line" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

interface TabItem {
  label: string;
  name: string | number;
  [key: string]: any;
}

interface Props {
  modelValue?: string | number;
  tabs?: (string | TabItem)[];
  propLabel?: string;
  propValue?: string;
  disableItems?: (string | number)[];
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: "",
  tabs: () => [],
  propLabel: "label",
  propValue: "name",
  disableItems: () => []
});

const emit = defineEmits(["update:modelValue", "change"]);

const normalizedTabs = computed(() => {
  return props.tabs.map(tab => {
    if (typeof tab === "string") {
      return { label: tab, name: tab };
    }
    return {
      label: tab[props.propLabel as keyof typeof tab],
      name: tab[props.propValue as keyof typeof tab],
      ...tab
    };
  });
});

const handleTabClick = (val: string | number) => {
  emit("update:modelValue", val);
  emit("change", val);
};
</script>

<style lang="scss" scoped>
.tab-menu {
  display: flex;
  gap: 40px; /* Adjust gap as needed based on image spacing */
  align-items: center;
  width: 100%;
  padding: 10px 0;
  background-color: transparent;
}

.tab-item {
  position: relative;
  padding-bottom: 2px;
  font-size: 16px;
  font-weight: 500;
  color: #333;
  white-space: nowrap;
  cursor: pointer;
  transition: all 0.3s;

  &.disabled {
    color: var(--el-disabled-text-color) !important;
    cursor: not-allowed;
  }
}

.tab-item:hover {
  color: #d9001b;
}

.tab-item.active {
  font-weight: bold;
  color: #d9001b;
}

.active-line {
  position: absolute;
  bottom: -6px; /* Position below the text */
  left: 50%;
  width: 100%; /* Full width of the text or fixed width? Image shows it might be width of text or fixed. Let's try fixed or matching text width. */
  min-width: 24px;
  height: 3px;
  background-color: #d9001b;
  border-radius: 2px;
  transform: translateX(-50%);
}
</style>
