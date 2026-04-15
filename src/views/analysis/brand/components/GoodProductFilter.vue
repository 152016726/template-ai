<script setup lang="ts">
import { reactive, watch } from "vue";

// Define the shape of our filter form
export interface FilterForm {
  category: string;
  channel: string;
  brand: string;
}

const props = defineProps<{
  initialFilters?: Partial<FilterForm>;
}>();

const emit = defineEmits<{
  (e: "change", filters: FilterForm): void;
}>();

const form = reactive<FilterForm>({
  category: props.initialFilters?.category || "燃热",
  channel: props.initialFilters?.channel || "线上-全部",
  brand: props.initialFilters?.brand || "全部"
});

// Watch for changes and emit
watch(
  form,
  newVal => {
    emit("change", newVal);
  },
  { deep: true }
);
</script>

<template>
  <el-form :inline="true" :model="form" class="good-product-filter-form">
    <el-form-item label="品类">
      <el-select v-model="form.category" placeholder="请选择品类" style="width: 120px">
        <el-option label="燃热" value="燃热" />
        <el-option label="电热" value="电热" />
      </el-select>
    </el-form-item>

    <el-form-item label="渠道">
      <el-select v-model="form.channel" placeholder="请选择渠道" style="width: 120px">
        <el-option label="线上-全部" value="线上-全部" />
        <el-option label="线下-全部" value="线下-全部" />
      </el-select>
    </el-form-item>

    <el-form-item label="品牌">
      <el-select v-model="form.brand" placeholder="请选择品牌" style="width: 120px">
        <el-option label="全部" value="全部" />
        <el-option label="万家乐" value="万家乐" />
      </el-select>
    </el-form-item>
  </el-form>
</template>

<style scoped>
/* Optional: Customize form item margins if needed */
.good-product-filter-form .el-form-item {
  margin-right: 32px;
  margin-bottom: 0;
}

:deep(.el-form-item__label) {
  font-weight: normal;
  color: #999;
}
</style>
