<script setup lang="ts">
import { ref } from "vue";
import FilterForm from "../filterForm.vue";
import ChannelMap from "@/components/ChannelMap.vue";

defineOptions({ name: "RegionalAnalysis" });

const priceRange = ref("全部");

const tableData = ref([
  {
    province: "整体市场",
    total: { amount: { val: 27102, pct: 16.7 }, share: { val: "13.2%", pct: 2.2 } },
    vanward: { amount: { val: 27102, pct: 16.7 }, share: { val: "13.2%", pct: 2.2 } }
  },
  {
    province: "江苏",
    total: { amount: { val: 26645, pct: -10.3 }, share: { val: "13.0%", pct: -2.8 } },
    vanward: { amount: { val: 26645, pct: -10.3 }, share: { val: "13.0%", pct: -2.8 } }
  },
  {
    province: "山东",
    total: { amount: { val: 23017, pct: 2.0 }, share: { val: "11.2%", pct: 0.3 } },
    vanward: { amount: { val: 23017, pct: 2.0 }, share: { val: "11.2%", pct: 0.3 } }
  },
  {
    province: "广东",
    total: { amount: { val: 20999, pct: 3.7 }, share: { val: "10.2%", pct: -4.0 } },
    vanward: { amount: { val: 20999, pct: 3.7 }, share: { val: "10.2%", pct: -4.0 } }
  },
  {
    province: "浙江",
    total: { amount: { val: 18478, pct: -0.6 }, share: { val: "9.0%", pct: 0 } },
    vanward: { amount: { val: 18478, pct: -0.6 }, share: { val: "9.0%", pct: 0 } }
  },
  {
    province: "湖南",
    total: { amount: { val: 18478, pct: -0.6 }, share: { val: "9.0%", pct: 0 } },
    vanward: { amount: { val: 18478, pct: -0.6 }, share: { val: "9.0%", pct: 0 } }
  },
  {
    province: "安徽",
    total: { amount: { val: 20999, pct: 3.7 }, share: { val: "10.2%", pct: -4.0 } },
    vanward: { amount: { val: 20999, pct: 3.7 }, share: { val: "10.2%", pct: -4.0 } }
  },
  {
    province: "北京",
    total: { amount: { val: 18478, pct: -0.6 }, share: { val: "9.0%", pct: 0 } },
    vanward: { amount: { val: 18478, pct: -0.6 }, share: { val: "9.0%", pct: 0 } }
  },
  {
    province: "上海",
    total: { amount: { val: 18478, pct: -0.6 }, share: { val: "9.0%", pct: 0 } },
    vanward: { amount: { val: 18478, pct: -0.6 }, share: { val: "9.0%", pct: 0 } }
  }
]);

const headerStyle = {
  background: "#F2F3F5",
  color: "#4E5969",
  fontWeight: "normal",
  fontSize: "12px",
  textAlign: "center"
};
const cellStyle = { fontSize: "12px", color: "#1D2129", textAlign: "center" };
</script>

<template>
  <div class="regional-analysis">
    <!-- Filters -->
    <div class="flex items-center gap-[20px] mb-[30px]">
      <FilterForm />
      <div class="flex items-center">
        <span class="text-[14px] text-[#adadad] mr-[15px]">价格段</span>
        <el-select v-model="priceRange" style="width: 150px">
          <el-option label="全部" value="全部" />
          <el-option label="1500以下" value="1500-" />
          <el-option label="1500-2000" value="1500-2000" />
        </el-select>
      </div>
    </div>

    <!-- Layout -->
    <div class="flex gap-[40px]">
      <!-- Left Map -->
      <ChannelMap
        class="w-[50%] h-[600px]"
        :mapData="[
          { name: '江苏', value: 100, itemStyle: { areaColor: '#409eff' } },
          { name: '山东', value: 100, itemStyle: { areaColor: '#66b1ff' } },
          { name: '广东', value: 100, itemStyle: { areaColor: '#a0cfff' } }
        ]"
      />

      <!-- Right Table -->
      <div class="w-[50%]">
        <div class="text-[14px] font-bold text-[#1D2129] mb-[12px]">区域份额</div>
        <vxe-table
          :data="tableData"
          show-overflow
          auto-resize
          :header-cell-style="headerStyle"
          :cell-style="cellStyle"
        >
          <vxe-column field="province" title="省份" min-width="100" />

          <vxe-colgroup field="group2" title="整体" align="center">
            <vxe-column field="total.amount.val" title="零售额（万）" min-width="120">
              <template #default="{ row }">
                <div class="flex flex-col">
                  <span :class="row.total.amount.pct < 0 ? 'text-[#F53F3F]' : 'text-[#00B42A]'">
                    {{ row.total.amount.val }}
                  </span>
                  <span
                    class="text-[10px]"
                    :class="row.total.amount.pct < 0 ? 'text-[#F53F3F]' : 'text-[#00B42A]'"
                  >
                    {{ row.total.amount.pct > 0 ? "+" : "" }}{{ row.total.amount.pct }}%
                  </span>
                </div>
              </template>
            </vxe-column>
            <vxe-column field="total.share.val" title="市场占有率" min-width="120">
              <template #default="{ row }">
                <div class="flex flex-col">
                  <span :class="row.total.share.pct < 0 ? 'text-[#F53F3F]' : 'text-[#00B42A]'">
                    {{ row.total.share.val }}
                  </span>
                  <span
                    class="text-[10px]"
                    :class="row.total.share.pct < 0 ? 'text-[#F53F3F]' : 'text-[#00B42A]'"
                  >
                    {{ row.total.share.pct > 0 ? "+" : "" }}{{ row.total.share.pct }}%
                  </span>
                </div>
              </template>
            </vxe-column>
          </vxe-colgroup>

          <vxe-colgroup field="group1" title="万家乐" align="center">
            <vxe-column field="vanward.amount.val" title="零售额（万）" min-width="120">
              <template #default="{ row }">
                <div class="flex flex-col">
                  <span :class="row.vanward.amount.pct < 0 ? 'text-[#F53F3F]' : 'text-[#00B42A]'">
                    {{ row.vanward.amount.val }}
                  </span>
                  <span
                    class="text-[10px]"
                    :class="row.vanward.amount.pct < 0 ? 'text-[#F53F3F]' : 'text-[#00B42A]'"
                  >
                    {{ row.vanward.amount.pct > 0 ? "+" : "" }}{{ row.vanward.amount.pct }}%
                  </span>
                </div>
              </template>
            </vxe-column>
            <vxe-column field="vanward.share.val" title="市场占有率" min-width="120">
              <template #default="{ row }">
                <div class="flex flex-col">
                  <span :class="row.vanward.share.pct < 0 ? 'text-[#F53F3F]' : 'text-[#00B42A]'">
                    {{ row.vanward.share.val }}
                  </span>
                  <span
                    class="text-[10px]"
                    :class="row.vanward.share.pct < 0 ? 'text-[#F53F3F]' : 'text-[#00B42A]'"
                  >
                    {{ row.vanward.share.pct > 0 ? "+" : "" }}{{ row.vanward.share.pct }}%
                  </span>
                </div>
              </template>
            </vxe-column>
          </vxe-colgroup>
        </vxe-table>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
:deep(.vxe-table) {
  --vxe-table-border-color: #f2f3f5;
  --vxe-table-header-background-color: #f2f3f5;
  --vxe-table-row-hover-background-color: #f7f8fa;

  .vxe-table--header-wrapper .vxe-table--header-border-line {
    border-bottom: none;
  }
}
</style>
