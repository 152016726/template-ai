<script setup lang="ts">
import ChannelTable from "./ChannelTable.vue";
import ChannelMap from "@/components/ChannelMap.vue";

defineOptions({
  name: "ChannelAnalysis"
});
</script>

<template>
  <div class="channel-analysis flex gap-4">
    <!-- Left: Table -->
    <div class="flex-[3] bg-white rounded-lg overflow-hidden flex flex-col">
      <ChannelTable />
    </div>

    <!-- Right: Map -->
    <div
      class="flex-[2] bg-white rounded-lg overflow-hidden p-4 pt-[0px] flex items-center justify-center"
    >
      <ChannelMap />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.channel-analysis {
  --vxe-table-column-padding-default: 6px 6px;
  --vxe-table-row-line-height: 20px;
  --vxe-table-header-background-color: #fff;

  :deep(.vxe-header--column) {
    font-size: 12px;
    font-weight: 500;
    color: #646a73;
    border-bottom: 1px solid #dee0e3 !important;

    &:hover {
      background-color: #f5f7fa;
    }
  }

  :deep(.vxe-body--column) {
    font-size: 14px;
    vertical-align: top;
    color: #1f2329;
    border-bottom: 1px solid #ebeff5 !important;
  }

  :deep(.vxe-table--render-default .vxe-body--column) {
    line-height: 1.5;
  }
}
</style>
