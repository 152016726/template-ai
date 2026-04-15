import { reactive } from "vue";
import type { FormRules } from "element-plus";

/**
 * 登录校验规则 - 已移除密码复杂度限制
 * 密码仅保留非空校验，登录失败完全依赖后端接口返回的错误信息
 */
const loginRules = reactive<FormRules>({
  password: [
    {
      required: true,
      message: "请输入密码",
      trigger: "blur"
    }
  ]
});

export { loginRules };
