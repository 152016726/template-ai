<template>
  <el-form :model="formInline" :inline="true" label-width="80">
    <el-form-item label="渠道">
      <el-select v-model="formInline.channel" placeholder="全部">
        <el-option
          v-for="item in amtourceList"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        />
      </el-select>
    </el-form-item>
    <el-form-item label="产品线">
      <el-select v-model="formInline.channel" placeholder="全部">
        <el-option
          v-for="item in amtourceList"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        />
      </el-select>
    </el-form-item>
    <el-form-item label="品类">
      <el-select v-model="formInline.category" placeholder="全部">
        <el-option
          v-for="item in amtourceList"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        />
      </el-select>
    </el-form-item>
    <el-form-item label="操盘">
      <el-select v-model="formInline.product" placeholder="全部">
        <el-option
          v-for="item in amtourceList"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        />
      </el-select>
    </el-form-item>
    <el-form-item label="价格段">
      <el-select v-model="formInline.price" placeholder="全部">
        <el-option
          v-for="item in amtourceList"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        />
      </el-select>
    </el-form-item>
  </el-form>
</template>

<script lang="ts" setup>
import { useVModel } from "@vueuse/core";
import { ref } from "vue";

type Props = {
  form?: Record<string, string>;
};

const props = withDefaults(defineProps<Props>(), {
  form: () => ({
    channel: "",
    category: "",
    product: "",
    price: ""
  })
});

const emits = defineEmits(["update:form"]);

const formInline = useVModel(props, "form", emits);
const amtourceList = ref([]);
</script>
