<script setup lang="ts">
defineOptions({ name: "HeaterBox" });

export interface LevelItem {
  level: string;
  value: number;
  color: string;
}

interface Props {
  titlePrefix?: string;
  data?: LevelItem[];
}

withDefaults(defineProps<Props>(), {
  titlePrefix: "电热",
  data: () => [
    { level: "A", value: 4, color: "#CFE4FF" },
    { level: "B", value: 23, color: "#8BBDF8" },
    { level: "C", value: 6, color: "#58A4F9" },
    { level: "D", value: 16, color: "#2589F9" }
  ]
});
</script>

<template>
  <div class="heater-box flex flex-col h-full bg-white">
    <div
      v-for="item in data"
      :key="item.level"
      class="level-row flex w-full"
      :style="{ flexGrow: item.value, flexShrink: 0, flexBasis: '42px' }"
    >
      <!-- 左侧颜色条块 -->
      <div
        class="left-bar w-[18px] h-full flex-shrink-0"
        :style="{ backgroundColor: item.color }"
      />

      <!-- 右侧文本内容 -->
      <div class="content flex-1 flex flex-col justify-center pl-[16px]">
        <div class="text-[12px] text-[#333333] mb-[4px] leading-none tracking-[0.5px]">
          {{ titlePrefix }}{{ item.level }}级项目数
        </div>
        <div class="text-[12px] font-bold text-[#333333] leading-none">
          {{ item.value }}
        </div>
      </div>
    </div>
    <div class="hover-box px-[20px] py-[10px] rounded-[10px] w-[420px]">
      <vxe-table
        :data="data"
        show-overflow
        auto-resize
        :header-cell-style="{
          color: '#adadad',
          fontWeight: 'normal',
          fontSize: '12px'
        }"
        :cell-style="{ fontSize: '12px', color: '#1D2129' }"
      >
        <vxe-column field="level" align="left" min-width="100" title="项目等级" />
        <vxe-column field="cycle" align="right" title="开发周期" />
        <vxe-column field="rate" align="right" title="及时率" />
      </vxe-table>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.heater-box {
  position: relative;

  &:hover {
    .hover-box {
      display: block;
    }
  }

  .level-row {
    min-height: 42px;
  }

  .hover-box {
    position: absolute;
    top: 40px;
    left: 30px;
    z-index: 100;
    display: none;
    background-color: #fff;
    box-shadow: 0 2px 10px #000;
  }

  :deep(.vxe-table) {
    --vxe-table-header-background-color: #fff;

    .vxe-table--header-wrapper .vxe-table--header-border-line {
      border-bottom: none;
    }

    .vxe-table--border-line {
      border: none !important;
    }

    .vxe-header--column {
      --vxe-table-column-padding-default: 0 0;

      background-image: none;
    }
  }
}
</style>
