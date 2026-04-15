import Cookies from "js-cookie";
import { useUserStoreHook } from "@/store/modules/user";
import { storageLocal } from "@pureadmin/utils";

export interface DataInfo<T> {
  /** token */
  accessToken: string;
  /** `accessToken`的过期时间（时间戳） */
  expires: T;
  /** 用于调用刷新accessToken的接口时所需的token */
  refreshToken: string;
  /** 头像 */
  avatar?: string;
  /** 用户名 */
  username?: string;
  /** 昵称 */
  nickname?: string;
  /** 当前登录用户的角色 */
  roles?: Array<string>;
  /** 当前登录用户的按钮级别权限 */
  permissions?: Array<string>;
}

/** Token Cookie Key - 与 RuoYi 保持一致 */
export const TokenKey = "Admin-Token";
/** 用户信息 localStorage Key */
export const userKey = "user-info";
/**
 * 通过`multiple-tabs`是否在`cookie`中，判断用户是否已经登录系统，
 * 从而支持多标签页打开已经登录的系统后无需再登录。
 * 浏览器完全关闭后`multiple-tabs`将自动从`cookie`中销毁，
 * 再次打开浏览器需要重新登录系统
 * */
export const multipleTabsKey = "multiple-tabs";

/** 获取`token`（纯字符串） */
export function getToken(): string | undefined {
  return Cookies.get(TokenKey);
}

/** 获取用户信息 */
export function getUserInfo(): DataInfo<number> | null {
  return storageLocal().getItem(userKey);
}

/**
 * 设置`token`（纯字符串，与 RuoYi 一致）
 * @param token JWT token 字符串
 */
export function setToken(token: string) {
  const { isRemembered, loginDay } = useUserStoreHook();

  // 存储 token 到 Cookie
  Cookies.set(TokenKey, token);

  // 设置多标签页标记
  Cookies.set(
    multipleTabsKey,
    "true",
    isRemembered
      ? {
          expires: loginDay
        }
      : {}
  );
}

/**
 * 设置用户信息到 localStorage 和 Store
 */
export function setUserInfo(data: {
  avatar?: string;
  username?: string;
  nickname?: string;
  roles?: Array<string>;
  permissions?: Array<string>;
}) {
  const { avatar = "", username = "", nickname = "", roles = [], permissions = [] } = data;

  useUserStoreHook().SET_AVATAR(avatar);
  useUserStoreHook().SET_USERNAME(username);
  useUserStoreHook().SET_NICKNAME(nickname);
  useUserStoreHook().SET_ROLES(roles);
  useUserStoreHook().SET_PERMS(permissions);

  storageLocal().setItem(userKey, {
    avatar,
    username,
    nickname,
    roles,
    permissions
  });
}

/** 删除`token`以及key值为`user-info`的localStorage信息 */
export function removeToken() {
  Cookies.remove(TokenKey);
  Cookies.remove(multipleTabsKey);
  storageLocal().removeItem(userKey);
}

/** 格式化token（jwt格式） - 用于获取 Authorization 请求头 */
export const formatToken = (token: string): string => {
  return "Bearer " + token;
};

/** 是否有按钮级别的权限（根据登录接口返回的`permissions`字段进行判断）*/
export const hasPerms = (value: string | Array<string>): boolean => {
  if (!value) return false;
  const allPerms = "*:*:*";
  const { permissions } = useUserStoreHook();
  if (!permissions) return false;
  if (permissions.length === 1 && permissions[0] === allPerms) return true;

  const isAuths =
    typeof value === "string"
      ? permissions.includes(value)
      : value.every(v => permissions.includes(v));
  return isAuths;
};
