<template>
  <div
    class="bank-top h-[105px] flex justify-between items-center px-[40px] rounded-[5px] mb-[10px]"
  >
    <div class="flex">
      <p class="text-[32px] mr-[44px] leading-[32px] h-[32px]">数据银行</p>
      <div class="flex items-center">
        <el-button type="primary">指标</el-button>
        <el-button type="info" text disabled>看板</el-button>
        <el-button type="info" text disabled>主数据</el-button>
      </div>
    </div>
    <div class="flex gap-[60px] items-center">
      <div class="flex flex-col">
        <span class="text-[12px] text-[#383838] leading-[18px]">指标总数</span>
        <span class="text-[20px] text-[#383838] leading-[30px] font-bold my-[2px]">
          {{ totalIndicators }}
        </span>
        <span class="text-[12px] color-adadad">
          环比
          <i class="corner ml-[5px] relative top-[-10px]" />
          <i class="text-[#0ed600] ml-[5px]">18</i>
        </span>
      </div>
      <div class="flex flex-col">
        <span class="text-[12px] text-[#383838] leading-[18px]">经营指标</span>
        <span class="text-[20px] text-[#383838] leading-[30px] font-bold my-[2px]">
          {{ businessIndicators }}
        </span>
        <span class="text-[12px] color-adadad">
          环比
          <i class="corner ml-[5px] relative top-[-10px]" />
          <i class="text-[#0ed600] ml-[5px]">1</i>
        </span>
      </div>
      <div class="flex flex-col">
        <span class="text-[12px] text-[#383838] leading-[18px]">运营指标</span>
        <span class="text-[20px] text-[#383838] leading-[30px] font-bold my-[2px]">
          {{ operationIndicators }}
        </span>
        <span class="text-[12px] color-adadad">
          环比
          <i class="corner ml-[5px] relative top-[-10px]" />
          <i class="text-[#0ed600] ml-[5px]">0</i>
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted } from "vue";
import { storeToRefs } from "pinia";
import { useSystemStoreWithOut } from "@/store/modules/system";

const systemStore = useSystemStoreWithOut();
const { totalIndicators, businessIndicators, operationIndicators } = storeToRefs(systemStore);
</script>

<style scoped lang="scss">
.bank-top {
  background-image: url("@/assets/images/index-bg.jpg");

  :deep(.el-button) {
    padding: 16.5px 20px;
    border-radius: 20px;

    > span {
      margin-top: 0;
      margin-bottom: 2px;
    }
  }

  .corner {
    border-top: 5px solid transparent;
    border-right: 5px solid transparent;
    border-bottom: 5px solid #0ed600;
    border-left: 5px solid transparent;
  }
}
</style>
