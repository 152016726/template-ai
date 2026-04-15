/**
 * Token 工具函数 - 转发到 @/utils/auth
 * 保持向后兼容性，新代码应直接使用 @/utils/auth
 */
import {
  getToken as _getToken,
  setToken as _setToken,
  removeToken as _removeToken,
  setUserInfo
} from "@/utils/auth";

export { setUserInfo };
export type { DataInfo } from "@/utils/auth";

/** 获取 token（纯字符串） */
export function getToken(): string | undefined {
  return _getToken();
}

/** 设置 token（纯字符串） */
export function setToken(token: string) {
  return _setToken(token);
}

/** 移除 token */
export function removeToken() {
  return _removeToken();
}
