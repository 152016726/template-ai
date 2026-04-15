<script setup lang="ts">
import { ref } from "vue";
import { useVModel } from "@vueuse/core";

// 定义表单数据接口
interface FilterFormData {
  category?: string;
  source?: string;
  brand?: string;
}

// 定义列表项接口
interface ListItem {
  launch_time: string;
  [key: string]: any; // 允许其他属性
}

// 定义组件 Props 接口
interface Props {
  collect?: FilterFormData;
  categoryList?: ListItem[];
  sourceList?: ListItem[];
  brandList?: ListItem[];
}

const props = withDefaults(defineProps<Props>(), {
  collect: () => ({})
});

const emits = defineEmits<{
  (e: "update:collect", value: FilterFormData): void;
}>();

const form = useVModel(props, "collect", emits);

const initData = () => {};

// Product Efficiency Data
const radioType = ref("万");
const radioList = ref([
  {
    label: "全部",
    value: "万",
    key: "amt"
  },
  {
    label: "新品占比",
    value: "台",
    key: "cnt"
  }
]);
</script>

<template>
  <el-form class="form">
    <el-form-item label="品类">
      <el-select
        v-model="form.category"
        filterable
        clearable
        placeholder="请选择内容"
        @change="initData"
      >
        <el-option
          v-for="(item, index) in categoryList"
          :key="index"
          :lable="item.launch_time"
          :value="item.launch_time"
        />
      </el-select>
    </el-form-item>
    <el-form-item label="分类">
      <el-radio-group v-model="radioType" class="radio-group">
        <el-radio v-for="item in radioList" :key="item.value" v-bind="item" />
      </el-radio-group>
    </el-form-item>
  </el-form>
</template>

<style lang="scss" scoped>
.form {
  :deep(*) {
    .el-form-item__label {
      padding: 0 15px 0 0;
      font-weight: normal;
      color: #adadad;
    }

    .el-form-item {
      margin-right: 30px;
      margin-bottom: 0;
    }
  }
}
</style>
