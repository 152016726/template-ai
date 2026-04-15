<template>
  <div class="flex items-center justify-between bg-[#fff] p-[16px]">
    <div class="flex-1">
      <slot />
    </div>
    <div class="flex">
      <el-button
        v-for="item in SALE_DATE_TYPE"
        :key="item.value"
        :type="tab === item.value ? 'primary' : 'default'"
        class="mr-[5px]"
        @click="setTab(item.value)"
      >
        {{ item.label }}
      </el-button>
      <div
        class="animate overflow-hidden"
        :class="{
          'w-[130px]': tab === 'month',
          'w-[0px]': tab !== 'month'
        }"
      >
        <el-date-picker
          v-model="monthValue"
          type="month"
          placeholder="选择月份"
          value-format="YYYY-MM"
          class="month-date-picker"
        />
      </div>
      <div
        class="flex items-center animate overflow-hidden"
        :class="{
          'w-[220px]': tab === 'custom',
          'w-[0px]': tab !== 'custom'
        }"
      >
        <el-date-picker
          v-model="dateList"
          type="daterange"
          range-separator="-"
          value-format="YYYY-MM-DD"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          class="custom-date-picker"
        />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useVModel } from "@vueuse/core";
import { SALE_DATE_TYPE, DateTypeCode } from "@/utils/staticData";

type Props = {
  tab?: string;
  month?: string;
  dateRange?: string[];
};

const emit = defineEmits(["update:month", "update:dateRange", "update:tab"]);
const props = withDefaults(defineProps<Props>(), {
  tab: "month",
  month: "",
  dateRange: () => []
});

const monthValue = useVModel(props, "month", emit);
const dateList = useVModel(props, "dateRange", emit);
const tab = useVModel(props, "tab", emit);

defineOptions({
  name: "HeaderColumn"
});

const setTab = (val: string) => {
  tab.value = val;
};
</script>

<style lang="scss" scoped>
.animate {
  transition: all 0.5s;
}

:deep() {
  .month-date-picker {
    --el-date-editor-width: 126px !important;

    border-radius: 0;
  }

  .custom-date-picker {
    --el-date-editor-width: 220px !important;

    border-radius: 0;
  }

  .el-button + .el-button {
    margin-right: 5px;
    margin-left: 0;
  }

  .el-button {
    padding: 4px 8px;
    line-height: 22px;
    border-radius: 0;

    > span {
      margin-top: 0;
    }
  }

  .el-button--primary {
    min-width: 0;
  }
}
</style>
