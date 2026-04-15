<template>
  <div class="technology-module">
    <div class="header-actions flex justify-between items-center mb-2.5">
      <ButtonTab v-model:value="activeTab" :source="tabList" />
    </div>

    <div class="category-filter flex items-center gap-5">
      <span class="text-[#666] text-sm">品类</span>
      <el-radio-group v-model="activeCategory">
        <el-radio label="燃热" value="燃热">燃热</el-radio>
        <el-radio label="电热" value="电热">电热</el-radio>
        <el-radio label="燃气灶" value="燃气灶">燃气灶</el-radio>
        <el-radio label="消毒柜" value="消毒柜">消毒柜</el-radio>
      </el-radio-group>
    </div>

    <div v-if="activeTab === '2'" class="category-filter flex items-center gap-5">
      <span class="text-[#666] text-sm">特性</span>
      <el-radio-group v-model="activeCategory">
        <el-radio label="零冷水" value="零冷水">零冷水</el-radio>
        <el-radio label="小体积" value="小体积">小体积</el-radio>
        <el-radio label="养肤浴" value="养肤浴">养肤浴</el-radio>
        <el-radio label="高效能" value="高效能">高效能</el-radio>
      </el-radio-group>
    </div>

    <PatentSummary v-if="activeTab === '1'" />
    <PatentTable v-if="activeTab === '1'" />
    <TechRoadmap v-if="activeTab === '2'" />
    <TechTable v-if="activeTab === '2'" :columns="monthColumns" :data="progressData" />
    <PatentSummary v-if="activeTab === '3'" />
    <PatentTable v-if="activeTab === '3'" />
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import ButtonTab from "@/views/components/buttonTab.vue";
import PatentSummary from "../../components/PatentSummary.vue";
import PatentTable from "../../components/PatentTable.vue";
import TechRoadmap from "../../components/TechRoadmap.vue";
import TechTable from "../../components/TechTable.vue";

defineOptions({
  name: "Technology"
});

const activeTab = ref("1");
const tabList = [
  { label: "专利布局", value: "1" },
  { label: "技术开发", value: "2" },
  { label: "技术背书", value: "3" }
];

const activeCategory = ref("燃热");

// Configure Table Columns
const monthColumns = ref([
  { prop: "m11", label: "过程1" },
  { prop: "m10", label: "过程2" },
  { prop: "m9", label: "过程3" },
  { prop: "m8", label: "过程4" },
  { prop: "m7", label: "过程5" },
  { prop: "m6", label: "过程6" }
]);

// Configure Table Data
const progressData = ref([
  {
    id: 1,
    name: "热水产品线降本项目组",
    m11: { current: "300W", target: "200W", status: "success" },
    m10: { current: "300W", target: "200W", status: "success" },
    m9: { current: "300W", target: "200W", status: "success" },
    m8: { current: "300W", target: "200W", status: "success" },
    m7: { current: "300W", target: "200W", status: "success" },
    m6: { current: "300W", target: "200W", status: "success" },
    project: "DR2025-C15",
    projectLeader: "张三",
    level: "C",
    status: "延期"
  }
]);
</script>

<!-- <style lang="scss" scoped></style> -->
