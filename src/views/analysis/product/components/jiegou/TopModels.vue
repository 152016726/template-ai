<script setup lang="ts">
import { ref } from "vue";
import FilterForm from "../filterForm.vue";

defineOptions({ name: "TopModels" });

const priceRange = ref("全部");

const topData = ref([
  { brand: "万家乐", label: "TOP20", count: 2, pct: -1, isNegative: true },
  { brand: "万和", label: "TOP20", count: 3, pct: 2, isNegative: false },
  { brand: "美的", label: "TOP20", count: 0, pct: 0, isNegative: false },
  { brand: "海尔", label: "TOP20", count: 2, pct: 1, isNegative: false },
  { brand: "卡萨帝", label: "TOP20", count: 6, pct: 0, isNegative: false }
]);

const tableData = ref(
  Array.from({ length: 9 }).map((_, index) => ({
    rank: index + 1,
    brand: ["卡萨帝", "A.O史密斯", "万和", "万家乐", "海尔", "华帝", "万家乐", "海尔", "华帝"][
      index
    ],
    model: "JSLQ27-CTE816",
    date: "2023-11-20",
    contrib: 13.55,
    amount: {
      val: (27102 - index * 1000).toLocaleString(),
      pct: index === 1 ? -10.3 : 16.7 - index,
      isNegative: index === 1
    },
    volume: {
      val: (27102 - index * 1000).toLocaleString(),
      pct: index === 1 ? -10.3 : 16.7 - index,
      isNegative: index === 1
    },
    share: {
      val: (13.2 - index * 0.5).toFixed(1) + "%",
      pct: index === 1 ? -2.8 : 2.2 - index * 0.2,
      isNegative: index === 1 || index === 3
    },
    price: { val: 5113 + index * 100, pct: index === 0 ? -2.9 : 0.7, isNegative: index === 0 }
  }))
);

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
  <div class="top-models">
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

    <!-- Top Key Stats Row -->
    <div class="flex items-center gap-[60px] mb-[30px]">
      <div v-for="(item, index) in topData" :key="index" class="stat-item flex flex-col">
        <div class="text-[12px] text-[#4E5969]">
          <span class="mr-[4px]">{{ item.brand }}</span>
          <span>{{ item.label }}</span>
        </div>
        <div class="flex items-end gap-[12px] mt-[10px]">
          <span
            class="text-[28px] font-bold leading-none"
            :class="item.count > 0 ? 'text-[#00B42A]' : 'text-[#1D2129]'"
            :style="item.brand === '万家乐' && item.count > 0 ? { color: '#F53F3F' } : {}"
          >
            {{ item.count }}
          </span>
          <span
            class="text-[12px] mb-[4px]"
            :class="item.isNegative ? 'text-[#F53F3F]' : 'text-[#00B42A]'"
          >
            同比: {{ item.pct }}
          </span>
        </div>
      </div>
    </div>

    <!-- Table Title -->
    <div class="text-[14px] font-bold text-[#1D2129] mb-[12px]">TOP50单品</div>

    <!-- Vxe Table -->
    <vxe-table
      :data="tableData"
      show-overflow
      auto-resize
      :header-cell-style="headerStyle"
      :cell-style="cellStyle"
    >
      <vxe-column field="rank" title="排名" min-width="60" />
      <vxe-column field="brand" title="品牌" min-width="100" />
      <vxe-column field="model" title="型号" min-width="150" />
      <vxe-column field="date" title="上市时间" min-width="120" />
      <vxe-column field="contrib" title="品牌贡献率" min-width="120" />

      <vxe-column field="amount" title="零售额（万）" min-width="120">
        <template #default="{ row }">
          <div class="flex flex-col items-center">
            <span :class="row.amount.isNegative ? 'text-[#F53F3F]' : 'text-[#00B42A]'">
              {{ row.amount.val }}
            </span>
            <span
              class="text-[10px] text-[#86909C]"
              :class="row.amount.isNegative ? 'text-[#F53F3F]' : 'text-[#00B42A]'"
            >
              {{ row.amount.pct > 0 ? "+" : "" }}{{ row.amount.pct.toFixed(1) }}%
            </span>
          </div>
        </template>
      </vxe-column>

      <vxe-column field="volume" title="零售量（万）" min-width="120">
        <template #default="{ row }">
          <div class="flex flex-col items-center">
            <span :class="row.volume.isNegative ? 'text-[#F53F3F]' : 'text-[#00B42A]'">
              {{ row.volume.val }}
            </span>
            <span
              class="text-[10px] text-[#86909C]"
              :class="row.volume.isNegative ? 'text-[#F53F3F]' : 'text-[#00B42A]'"
            >
              {{ row.volume.pct > 0 ? "+" : "" }}{{ row.volume.pct.toFixed(1) }}%
            </span>
          </div>
        </template>
      </vxe-column>

      <vxe-column field="share" title="市场占有率" min-width="120">
        <template #default="{ row }">
          <div class="flex flex-col items-center">
            <span :class="row.share.isNegative ? 'text-[#F53F3F]' : 'text-[#00B42A]'">
              {{ row.share.val }}
            </span>
            <span
              class="text-[10px] text-[#86909C]"
              :class="row.share.isNegative ? 'text-[#F53F3F]' : 'text-[#00B42A]'"
            >
              {{ row.share.pct > 0 ? "+" : "" }}{{ row.share.pct.toFixed(1) }}%
            </span>
          </div>
        </template>
      </vxe-column>

      <vxe-column field="price" title="均价" min-width="120">
        <template #default="{ row }">
          <div class="flex flex-col items-center">
            <span :class="row.price.isNegative ? 'text-[#F53F3F]' : 'text-[#00B42A]'">
              {{ row.price.val }}
            </span>
            <span
              class="text-[10px] text-[#86909C]"
              :class="row.price.isNegative ? 'text-[#F53F3F]' : 'text-[#00B42A]'"
            >
              {{ row.price.pct > 0 ? "+" : "" }}{{ row.price.pct.toFixed(1) }}%
            </span>
          </div>
        </template>
      </vxe-column>
    </vxe-table>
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
