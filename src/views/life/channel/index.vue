<template>
  <div class="px-[16px] py-[12px]">
    <div class="content-scroll">
      <div class="w-full p-[20px] bg-[#fff] mb-[10px]">
        <el-scrollbar direction="horizontal">
          <div class="flex items-center gap-[12px]">
            <shop-card
              v-for="(item, index) in shopCardList"
              :key="index"
              v-model:card="product_cycle"
              :card-item="item"
              :isActive="product_cycle === item.product_cycle"
            />
          </div>
        </el-scrollbar>
        <!-- <div
          class="min-h-[100px] px-[15px] py-[10px] bg-[#fff] w-full border border-solid border-[#d90010] rounded-[4px]"
        >
          <p class="color-d9001b font-bold text-[16px] mb-[5px]">产品观察（5）</p>
        </div> -->
      </div>
      <Content :product_cycle="product_cycle" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { reactive, ref, onBeforeMount } from "vue";
import shopCard from "./components/shopCard.vue";
import Content from "./modules/content.vue";
import { getLifeCycMgmCard } from "@/api/life/cyc";

defineOptions({
  name: "LifeChannel"
});

const shopCardList = ref([]);

const product_cycle = ref("");

onBeforeMount(() => {
  initData();
});

function initData() {
  getLifeCycMgmCard().then(res => {
    shopCardList.value = res.data;
  });
}
</script>

<style lang="scss" scoped>
.content-scroll {
  height: calc(100vh - 74px);
}
</style>
