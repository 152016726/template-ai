<script setup lang="ts">
import { ref } from "vue";
import ButtonTab from "@/views/components/buttonTab.vue";
import { DictOnlineCode } from "@/utils/staticData";
import EfilterForm from "../../components/efilterForm.vue";
import SkuTable from "../../components/SkuTable.vue";
import SkuContribChart from "../../components/SkuContribChart.vue";
import ProjectPipeline from "../../components/ProjectPipeline.vue";
import LaunchCalendar from "../../components/LaunchCalendar.vue";
import EfficiencyChart from "../../components/efficiencyChart.vue";

defineOptions({
  name: "Efficiency"
});

const filterTab = ref(DictOnlineCode.CHANNEL);
const amtourceList = ref([
  {
    label: "产品效率",
    value: DictOnlineCode.CHANNEL
  },
  {
    label: "研发效率",
    value: DictOnlineCode.CATEGORY
  }
]);

// Product Efficiency Data
const unitType = ref("万");
const unitList = ref([
  {
    label: "线上",
    value: "万",
    key: "amt"
  },
  {
    label: "线下",
    value: "台",
    key: "cnt"
  }
]);

// R&D Efficiency Data
const rdCategory = ref("燃热");
const rdLevel = ref("A级");
const rdType = ref("开发周期");
</script>

<template>
  <div class="efficiency-module">
    <ButtonTab v-model:value="filterTab" class="mb-5" :source="amtourceList" />

    <!-- Product Efficiency View -->
    <div v-if="filterTab === DictOnlineCode.CHANNEL" class="product-efficiency">
      <EfilterForm />
      <div class="efficiency-content">
        <div class="table-section">
          <SkuTable />
        </div>
        <div class="chart-section">
          <el-radio-group v-model="unitType" class="radio-group">
            <el-radio v-for="item in unitList" :key="item.value" v-bind="item" />
          </el-radio-group>
          <div class="charts-container">
            <SkuContribChart class="chart-item" />
            <SkuContribChart class="chart-item" />
          </div>
        </div>
      </div>
    </div>

    <!-- R&D Efficiency View -->
    <div v-if="filterTab === DictOnlineCode.CATEGORY" class="rd-efficiency">
      <EfficiencyChart />
      <!-- Filters -->
      <div class="filter-bar flex flex-col mb-4 bg-white px-4 rounded">
        <div class="flex items-center gap-3 mb-[10px]">
          <span class="text-[#666] text-sm">品类</span>
          <el-select v-model="rdCategory" style="width: 150px" placeholder="请选择">
            <el-option label="燃热" value="燃热" />
          </el-select>
        </div>
        <div class="flex items-center gap-3">
          <span class="text-[#666] text-sm">级别</span>
          <el-radio-group v-model="rdLevel">
            <el-radio label="A级">A级</el-radio>
            <el-radio label="B级">B级</el-radio>
            <el-radio label="C级">C级</el-radio>
            <el-radio label="D级">D级</el-radio>
          </el-radio-group>
        </div>
        <div class="flex items-center gap-3">
          <span class="text-[#666] text-sm">级别</span>
          <el-radio-group v-model="rdType">
            <el-radio label="开发周期">开发周期</el-radio>
            <el-radio label="及时率">及时率</el-radio>
          </el-radio-group>
        </div>
      </div>

      <!-- Pipeline -->
      <ProjectPipeline />

      <!-- Calendar -->
      <LaunchCalendar />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.efficiency-module {
  .product-efficiency {
    .efficiency-content {
      display: flex;
      gap: 20px;
      align-items: stretch;

      .table-section {
        display: flex;
        flex-shrink: 0;
        flex-direction: column;
        width: 1000px;
      }

      .chart-section {
        display: flex;
        flex: 1;
        flex-direction: column;
        min-width: 0;

        .radio-group {
          flex-shrink: 0;
          margin-bottom: 20px;
        }

        .charts-container {
          display: flex;
          flex: 1;
          flex-direction: column;
          gap: 20px;
          min-height: 0;

          .chart-item {
            display: flex;
            flex: 1;
            flex-direction: column;
            min-height: 0;

            :deep(.chart-container) {
              flex: 1;
              min-height: 0;

              .vue-echarts {
                height: 100% !important;
              }
            }
          }
        }
      }
    }
  }
}
</style>
