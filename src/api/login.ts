/**
 * 登录相关 API - 对齐 RuoYi 后端接口规范
 */
import { defHttp } from "@/utils/http";
import { ssoUrlApi } from "./utils";

/** 登录参数 */
export interface LoginParams {
  username: string;
  password: string;
  code?: string;
  uuid?: string;
}

/** 登录响应 */
export interface LoginResult {
  code: number;
  msg?: string;
  token: string;
}

/** 用户信息响应 */
export interface GetInfoResult {
  code: number;
  msg?: string;
  user: {
    id: number;
    userName: string;
    nickName?: string;
    avatar?: string;
    dept?: {
      id: number;
      deptName: string;
    };
    roles?: Array<{ roleId: number; roleName: string; roleKey: string }>;
  };
  roles: Array<string>;
  permissions: Array<string>;
}

/** 登录方法 */
export function login(data: LoginParams) {
  return defHttp.post<LoginResult>(
    {
      url: ssoUrlApi("/login"),
      data,
      headers: {
        isToken: false as any,
        repeatSubmit: false as any
      }
    },
    {
      isTransformResponse: false,
      withToken: false
    }
  );
}

/** 获取用户信息 */
export function getInfo() {
  return defHttp.get<GetInfoResult>(
    {
      url: ssoUrlApi("/getInfo")
    },
    {
      isTransformResponse: false
    }
  );
}

/** 退出登录 */
export function logout() {
  return defHttp.post<{ code: number; msg?: string }>(
    {
      url: ssoUrlApi("/logout")
    },
    {
      isTransformResponse: false
    }
  );
}

/** 获取验证码 */
export function getCodeImg() {
  return defHttp.get<{ captchaEnabled?: boolean; img?: string; uuid?: string }>(
    {
      url: ssoUrlApi("/captchaImage"),
      headers: {
        isToken: false as any
      }
    },
    {
      isTransformResponse: false,
      withToken: false
    }
  );
}
