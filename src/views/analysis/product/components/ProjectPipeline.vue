<template>
  <div class="project-pipeline-container bg-white">
    <div class="pipeline-steps flex items-stretch gap-[25px]">
      <div v-for="(step, index) in steps" :key="index" class="step-item flex-1 relative last:mr-0">
        <!-- Arrow Header -->
        <div class="step-header h-[40px] bg-[#F5F7FA] flex items-center px-4 relative mb-4">
          <span class="font-bold text-[#333] text-sm">{{ step.name }}</span>
          <span class="text-[#666] text-xs ml-2">(项目数 {{ step.count }}) ></span>
          <!-- CSS arrow shape using clip-path or absolute positioning -->
          <div
            class="arrow-shape absolute right-[-20px] top-0 h-full w-[20px] bg-[#F5F7FA] z-10"
            style="clip-path: polygon(0% 0%, 100% 50%, 0% 100%)"
          />
          <div
            v-if="index > 0"
            class="arrow-indent absolute left-[-25px] top-0 h-full w-[20px] bg-[#fff] z-10"
            style="
              width: 20px;
              background-color: #f5f7fa;
              clip-path: polygon(0% 0%, 100% 50%, 0% 100%);
            "
          >
            <!-- This is tricky with simple bg colors. Better to use SVG or standard CSS triangle hack -->
          </div>
          <!-- Simplified Visual matching the screenshot: Gray bar with arrow end -->
          <div
            class="absolute top-0 right-[-14px] w-0 h-0 border-t-[20px] border-t-transparent border-b-[20px] border-b-transparent border-l-[14px] border-l-[#F5F7FA]"
          />
          <div
            v-if="index > 0"
            class="absolute top-0 left-0 w-0 h-0 border-t-[20px] border-t-transparent border-b-[20px] border-b-transparent border-l-[14px] border-l-white"
          />
        </div>

        <!-- Content -->
        <div class="step-content px-2 pb-4">
          <div class="main-stat mb-4 flex items-center flex-wrap gap-2 text-[14px]">
            <span :class="getStatusColor(step.mainStat)">{{ step.mainStat.label }}</span>
            <span class="font-bold font-rubik" :class="getStatusColor(step.mainStat)">
              {{ step.mainStat.value }}
            </span>
            <span v-if="step.mainStat?.isLower" class="text-[12px] text-[#D9001B]">(低于)</span>
            <div class="icon-group flex items-center gap-1">
              <!-- Using icon placeholders -->
              <i
                class="bg-[#409EFF] w-4 h-4 rounded-full text-white text-[10px] flex items-center justify-center"
              >
                A
              </i>
              <span class="text-[#333] font-bold">{{ step.mainStat.range }}</span>
            </div>
          </div>

          <div class="sub-stats flex flex-col gap-2">
            <div
              v-for="(sub, subIdx) in step.subStats"
              :key="subIdx"
              class="flex items-center text-[12px]"
            >
              <span class="text-[#666]">{{ sub.label }}</span>
              <div class="flex items-center gap-1">
                <span class="font-medium text-[#333]">{{ sub.value }}</span>
                <span v-if="sub.isLower" class="text-[12px] text-[#D9001B]">(低于)</span>
                <div v-if="sub.range" class="icon-group flex items-center gap-1">
                  <i
                    class="bg-[#409EFF] w-3 h-3 rounded-full text-white text-[8px] flex items-center justify-center"
                  >
                    A
                  </i>
                  <span class="text-[#333]">{{ sub.range }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

interface SubStat {
  label: string;
  value: string | number;
  isLower?: boolean; // Red text (低于)
  range?: string; // Blue icon + range text
}

interface Step {
  name: string;
  count: number;
  mainStat: SubStat;
  subStats: SubStat[];
}

const steps = ref<Step[]>([
  {
    name: "立项",
    count: 20,
    mainStat: { label: "立项整体", value: 54, isLower: true, range: "7-57" },
    subStats: [
      { label: "立项周期", value: "55-64", isLower: true, range: "7-57" },
      { label: "工业设计", value: "25-65", isLower: true, range: "35-75" },
      { label: "可行性评估", value: "1-131", isLower: true, range: "35-75" },
      { label: "charter", value: 14, isLower: true, range: "4" }
    ]
  },
  {
    name: "计划",
    count: 30,
    mainStat: { label: "计划整体", value: 54, isLower: true, range: "7-57" },
    subStats: [{ label: "PDCP", value: "18-36", isLower: true, range: "0" }]
  },
  {
    name: "开发",
    count: 10,
    mainStat: { label: "开发整体", value: 54, isLower: true, range: "7-57" },
    subStats: [
      { label: "方案设计", value: "55-64", isLower: true, range: "7-57" },
      { label: "手板制作+测试", value: "25-65", isLower: true, range: "35-75" },
      { label: "自制模具", value: "1-131", isLower: true, range: "35-75" },
      { label: "外购模具", value: 14, isLower: true, range: "4" },
      { label: "新产品型检", value: 14, isLower: true, range: "4" }
    ]
  },
  {
    name: "验证",
    count: 20,
    mainStat: { label: "验收整体", value: 54, isLower: true, range: "7-57" },
    subStats: [
      { label: "国内认证", value: "55-64", isLower: true, range: "7-57" },
      { label: "试制+备料", value: "55-64", isLower: true, range: "7-57" }
    ]
  },
  {
    name: "发布",
    count: 30,
    mainStat: { label: "发布整体", value: 54, isLower: true, range: "7-57" },
    subStats: [{ label: "ADCP+上市", value: "55-64", isLower: true, range: "7-57" }]
  }
]);

const getStatusColor = (status: SubStat) => {
  return status.isLower ? "text-[#D9001B]" : "text-[#333]";
};
</script>

<style lang="scss" scoped>
.pipeline-steps {
  .step-header {
    background-color: #f5f7fa;
  }
}
</style>
