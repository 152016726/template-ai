<script setup lang="ts">
import Motion from "./utils/motion";
import { useRouter } from "vue-router";
import { message } from "@/utils/message";
import { loginRules } from "./utils/rule";
import { ref, reactive, toRaw } from "vue";
import { debounce } from "@pureadmin/utils";
import { useNav } from "@/layout/hooks/useNav";
import { useEventListener } from "@vueuse/core";
import type { FormInstance } from "element-plus";
import { useLayout } from "@/layout/hooks/useLayout";
import { useUserStoreHook } from "@/store/modules/user";
import { initRouter, getTopMenu } from "@/router/utils";
import { useRenderIcon } from "@/components/ReIcon/src/hooks";
import { useDataThemeChange } from "@/layout/hooks/useDataThemeChange";
import Lock from "~icons/ri/lock-fill";
import User from "~icons/ri/user-3-fill";
import slogan from "@/assets/login/slogan.png";
import logo from "@/assets/images/logo.png";
import lighthouse from "@/assets/images/lighthouse.png";

defineOptions({
  name: "Login"
});

const router = useRouter();
const loading = ref(false);
const disabled = ref(false);
const ruleFormRef = ref<FormInstance>();

const { initStorage } = useLayout();
initStorage();

const { dataTheme, overallStyle, dataThemeChange } = useDataThemeChange();
dataThemeChange(overallStyle.value);
const { title } = useNav();

const ruleForm = reactive({
  username: "",
  password: ""
});

const onLogin = async (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  await formEl.validate(valid => {
    if (valid) {
      loading.value = true;
      useUserStoreHook()
        .loginByUsername({
          username: ruleForm.username,
          password: ruleForm.password
        })
        .then(() => {
          // 登录成功后获取用户信息
          return useUserStoreHook().getInfo();
        })
        .then(() => {
          // 获取后端路由
          return initRouter();
        })
        .then(() => {
          disabled.value = true;
          // 优先使用动态路由的第一个菜单，如果没有则跳转到首页
          const targetPath = getTopMenu()?.path || "/index";
          router
            .push(targetPath)
            .then(() => {
              message("登录成功", { type: "success" });
            })
            .finally(() => (disabled.value = false));
        })
        .catch(err => {
          message(err?.message || "登录失败", { type: "error" });
        })
        .finally(() => (loading.value = false));
    }
  });
};

const immediateDebounce: any = debounce(formRef => onLogin(formRef), 1000, true);

useEventListener(document, "keydown", ({ code }) => {
  if (["Enter", "NumpadEnter"].includes(code) && !disabled.value && !loading.value)
    immediateDebounce(ruleFormRef.value);
});
</script>

<template>
  <div class="select-none">
    <div class="flex-c absolute right-5 top-3">
      <!-- 主题 -->
      <!-- <el-switch
        v-model="dataTheme"
        inline-prompt
        :active-icon="dayIcon"
        :inactive-icon="darkIcon"
        @change="dataThemeChange"
      /> -->
    </div>
    <div class="login-container">
      <div class="login-box">
        <div class="flex items-center mb-[65px]">
          <!-- <img :src="lighthouse" class="w-[100px] h-[100px]" alt="" /> -->
          <div class="w-[100px] h-[100px] img-logo" />
          <div class="ml-[40px]">
            <h1 class="text-left text-[48px] text-[#000] mb-[5px]">加速万家乐数字化转型</h1>
            <p class="text-left text-[#666] text-[14px]">
              Accelerate the transformation of the WJL towards digitalization
            </p>
          </div>
        </div>
        <div class="login-form ml-[140px]">
          <el-form ref="ruleFormRef" :model="ruleForm" :rules="loginRules" size="large">
            <Motion :delay="100">
              <el-form-item
                :rules="[
                  {
                    required: true,
                    message: '请输入账号',
                    trigger: 'blur'
                  }
                ]"
                prop="username"
              >
                <el-input
                  v-model="ruleForm.username"
                  clearable
                  placeholder="账号"
                  :prefix-icon="useRenderIcon(User)"
                />
              </el-form-item>
            </Motion>

            <Motion :delay="150">
              <el-form-item prop="password">
                <el-input
                  v-model="ruleForm.password"
                  clearable
                  show-password
                  placeholder="密码"
                  :prefix-icon="useRenderIcon(Lock)"
                />
              </el-form-item>
            </Motion>

            <Motion :delay="250">
              <el-button
                class="w-full mt-4!"
                size="default"
                type="primary"
                :loading="loading"
                :disabled="disabled"
                @click="onLogin(ruleFormRef)"
              >
                登录
              </el-button>
            </Motion>
          </el-form>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
@import url("@/style/login.css");
</style>

<style lang="scss" scoped>
.login-box {
  :deep(.el-input) {
    --el-input-width: 100% !important;
  }

  .img-logo {
    overflow: hidden;
    background: url("@/assets/images/lighthouse.png") no-repeat center center;
    background-size: 100% 100%;
    border-radius: 100%;
  }
}

:deep(.el-input-group__append, .el-input-group__prepend) {
  padding: 0;
}
</style>
