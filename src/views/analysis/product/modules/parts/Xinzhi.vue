<script setup lang="ts">
import { ref } from "vue";
import ButtonTab from "@/views/components/buttonTab.vue";
import MarketMind from "../../components/xinzhi/MarketMind.vue";
import SpecialResearch from "../../components/xinzhi/SpecialResearch.vue";
import UserExperience from "../../components/xinzhi/UserExperience.vue";
import UserEvaluation from "../../components/xinzhi/UserEvaluation.vue";

defineOptions({ name: "Xinzhi" });

const activeTab = ref("市场心智");

const tabs = ref([
  { label: "市场心智", value: "市场心智" },
  { label: "专项调研", value: "专项调研" },
  { label: "用户体验", value: "用户体验" },
  { label: "用户评价", value: "用户评价" }
]);
</script>

<template>
  <div class="xinzhi-module">
    <ButtonTab v-model:value="activeTab" :source="tabs" class="mb-[30px]" />

    <MarketMind v-if="activeTab === '市场心智'" />
    <SpecialResearch v-if="activeTab === '专项调研'" />
    <UserExperience v-if="activeTab === '用户体验'" />
    <UserEvaluation v-if="activeTab === '用户评价'" />
  </div>
</template>

<style lang="scss" scoped>
.xinzhi-module {
  margin-top: 20px;
}
</style>
