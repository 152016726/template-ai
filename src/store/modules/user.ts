import { defineStore } from "pinia";
import { type userType, store, router, resetRouter } from "../utils";
import {
  login as loginApi,
  getInfo as getInfoApi,
  logout as logoutApi,
  type LoginParams
} from "@/api/login";
import { setToken, removeToken, setUserInfo, getUserInfo } from "@/utils/auth";

export const useUserStore = defineStore("pure-user", {
  state: (): userType => ({
    // 头像
    avatar: getUserInfo()?.avatar ?? "",
    // 用户名
    username: getUserInfo()?.username ?? "",
    // 昵称
    nickname: getUserInfo()?.nickname ?? "",
    // 页面级别权限
    roles: getUserInfo()?.roles ?? [],
    // 按钮级别权限
    permissions: getUserInfo()?.permissions ?? [],
    // 是否勾选了登录页的免登录
    isRemembered: false,
    // 登录页的免登录存储几天，默认7天
    loginDay: 7
  }),
  actions: {
    /** 存储头像 */
    SET_AVATAR(avatar: string) {
      this.avatar = avatar;
    },
    /** 存储用户名 */
    SET_USERNAME(username: string) {
      this.username = username;
    },
    /** 存储昵称 */
    SET_NICKNAME(nickname: string) {
      this.nickname = nickname;
    },
    /** 存储角色 */
    SET_ROLES(roles: Array<string>) {
      this.roles = roles;
    },
    /** 存储按钮级别权限 */
    SET_PERMS(permissions: Array<string>) {
      this.permissions = permissions;
    },
    /** 存储是否勾选了登录页的免登录 */
    SET_ISREMEMBERED(bool: boolean) {
      this.isRemembered = bool;
    },
    /** 设置登录页的免登录存储几天 */
    SET_LOGINDAY(value: number) {
      this.loginDay = Number(value);
    },
    /** 登入 - 调用后端 /login 接口 */
    async loginByUsername(data: { username: string; password: string }) {
      return new Promise<void>((resolve, reject) => {
        const loginParams: LoginParams = {
          username: data.username.trim(),
          password: data.password
        };

        loginApi(loginParams)
          .then(res => {
            if (res.code === 200 && res.token) {
              setToken(res.token);
              resolve();
            } else {
              reject(new Error(res.msg || "登录失败"));
            }
          })
          .catch(error => {
            reject(error);
          });
      });
    },
    /** 获取用户信息 - 调用后端 /getInfo 接口 */
    async getInfo() {
      return new Promise<void>((resolve, reject) => {
        getInfoApi()
          .then(res => {
            if (res.code === 200) {
              const user = res.user;
              const roles = res.roles && res.roles.length > 0 ? res.roles : ["ROLE_DEFAULT"];
              const permissions = res.permissions || [];

              // 更新 Store 和 localStorage
              setUserInfo({
                avatar: user.avatar || "",
                username: user.userName,
                nickname: user.nickName || "",
                roles,
                permissions
              });

              resolve();
            } else {
              reject(new Error(res.msg || "获取用户信息失败"));
            }
          })
          .catch(error => {
            reject(error);
          });
      });
    },
    /** 前端登出（不调用接口） */
    logOut() {
      this.username = "";
      this.roles = [];
      this.permissions = [];
      removeToken();
      resetRouter();
      router.push("/login");
    },
    /** 后端登出（调用接口） */
    async logOutWithApi() {
      return new Promise<void>((resolve, reject) => {
        logoutApi()
          .then(() => {
            this.logOut();
            resolve();
          })
          .catch(error => {
            // 即使接口失败也清除本地状态
            this.logOut();
            reject(error);
          });
      });
    },
    /** 刷新`token` - 暂时保留，可能后续使用 */
    async handRefreshToken(data) {
      // TODO: 如果后端支持刷新 token，在此实现
      return Promise.resolve(data);
    }
  }
});

export function useUserStoreHook() {
  return useUserStore(store);
}
