<script setup lang="ts">
import { useRouter } from "vue-router";
import lightImg from "@/assets/images/dengta.jpg";

defineOptions({
  name: "404"
});

const router = useRouter();
</script>

<template>
  <div class="flex not-find">
    <div class="flex w-full justify-between flex-col items-center pt-[88px] pb-[100px]">
      <div class="flex flex-col items-center justify-center">
        <h1 class="text-[36px] leading-[36px] p-0 m-0 mb-[24px] text-[#000]">暂无看板权限</h1>
        <p class="tetx-[18px] text-[#383838]">请联系管理员开通权限</p>
      </div>
      <!-- <img :src="lightImg" alt="" /> -->
      <div class="flex items-center">
        <el-button class="btn404" type="primary" @click="router.push('/')">返回主页</el-button>
        <el-button class="btn404 bank" @click="router.push('/bank/dataBank')">数据银行</el-button>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.not-find {
  height: calc(100vh - 62px);
  background: url("@/assets/images/dengta.jpg") no-repeat center center;
  background-size: 100% 100%;

  .btn404 {
    overflow: hidden;
    border-radius: 20px;
  }

  :deep(*) {
    .el-button {
      padding: 12px 16px;
    }

    .el-button + .el-button {
      margin-left: 18px;
    }
  }

  .bank {
    color: $main-color !important;
    border-color: $main-color;
  }
}
</style>
