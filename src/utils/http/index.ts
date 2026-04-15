// axios配置  可自行根据项目进行更改，只需更改该文件即可，其他文件可以不动
// The axios configuration can be changed according to the project, just change the file, other files can be left unchanged

import type { AxiosResponse } from "axios";
import type { RequestOptions, Result } from "#/axios";
import type { AxiosTransform, CreateAxiosOptions } from "./axiosTransform";
import { VAxios } from "./Axios";
import { checkStatus } from "./checkStatus";
import { useGlobSetting } from "@/hooks/settings";
import { useMessage } from "@/hooks/useMessage";
import { RequestEnum, ResultEnum, ContentTypeEnum, SrcTypeEnum } from "@/enums/httpEnum";
import { isString } from "@/utils/is";
import { getToken } from "@/utils/tools/token";
import { setObjToUrlParams, deepMerge } from "@/utils/tools/validate";
import { useErrorLogStoreWithOut } from "@/store/modules/errorLog"; // 记录接口报错日志
import { joinTimestamp, formatRequestDate } from "./helper";
import { useUserStoreHook } from "@/store/modules/user";
import { setToken } from "@/utils/auth";
// import { useMessageStoreWithOut } from '/@/store/modules/message';
// import { router } from "@/router";

const globSetting = useGlobSetting();
const urlPrefix = globSetting.urlPrefix;
const { createErrorModal, createNotification } = useMessage();
// const messageStore = useMessageStoreWithOut();

// const __logoutTime = new Date().getTime(); // 登出提示的开始时间点（500ms内只弹一次弹窗）
let __sameDialog = new Date().getTime(); // 相同连续错误提示信息（500ms只展示一次）
let __lastErrMsg = ""; // 上一次错误提示信息
const DEBOUNCE = 500; // 间隔时间500ms

const noTipsURL = [
  // "/pos/insurance/lvLiangInsuranceAdvancePay/v001",
  // "card/login/loginCheck"
]; // 不需要错误提示的接口

// 将null值转换成空字符串
function dataNullToString(data) {
  for (const i in data) {
    if (typeof data[i] === "object" && data[i] !== null) {
      dataNullToString(data[i]);
    } else {
      if (data[i] === null) {
        data[i] = "";
      }
    }
  }
}

// 将null值转换成空字符串
function dataEmptyToNull(data) {
  for (const i in data) {
    if (typeof data[i] === "object" && data[i] !== null) {
      dataEmptyToNull(data[i]);
    } else {
      if (typeof data[i] === "string" && data[i].trim() === "") {
        data[i] = null;
      }
    }
  }
}

/**
 * @description: 数据处理，方便区分多种处理方式
 */
const transform: AxiosTransform = {
  /**
   * @description: 处理请求数据。如果数据不是预期格式，可直接抛出错误
   */
  transformRequestHook: (res: AxiosResponse<Result>, options: RequestOptions) => {
    const { isTransformResponse, isReturnNativeResponse } = options;
    const { url } = res.config;
    // 是否返回原生响应头 比如：需要获取响应头时使用该属性
    if (isReturnNativeResponse) {
      return res;
    }
    // 不进行任何处理，直接返回
    // 用于页面代码可能需要直接获取code，data，message这些信息时开启
    if (!isTransformResponse) {
      return res.data;
    }
    // 错误的时候返回

    const result = res.data;
    if (!result) {
      // return '[HTTP] Request has no return value';
      throw new Error("请求出错，请稍候重试");
    }
    //  这里 code，result，msg为 后台统一的字段，需要在 types.ts内修改为项目自己的接口返回格式
    const { code, msg } = result;

    // 这里逻辑可以根据项目进行修改
    const hasSuccess = result && Reflect.has(result, "code") && code === ResultEnum.success;
    if (hasSuccess) {
      dataNullToString(result);
      return result;
    }

    // 在此处根据自己项目的实际情况对不同的code执行不同的操作
    // 如果不希望中断当前请求，请return数据，否则直接抛出异常即可
    let timeoutMsg = "";
    switch (code) {
      case ResultEnum.TIMEOUT:
        timeoutMsg = "登录超时,请重新登录!";
        const userStore = useUserStoreHook();
        setToken(undefined);
        userStore.logOut();
        break;
      // case ResultEnum.nologin: {
      //   const __happenTime = new Date().getTime();
      //   const userStore = useUserStoreHook();
      //   try {
      //     if (
      //       __happenTime - __logoutTime > DEBOUNCE &&
      //       !url?.includes("card/login/loginCheck")
      //     ) {
      //       timeoutMsg = msg || "请重新登录";
      //       __logoutTime = __happenTime;
      //       userStore
      //         .logout()
      //         .then(() => {
      //           if (router.currentRoute?.name === "login") return;
      //           window.location.href =
      //             window.location.origin + "/pos-web-3/login";
      //         })
      //         .catch(() => {
      //           userStore.setToken(undefined);
      //           location.reload();
      //         });
      //     }
      //   } catch (e) {
      //     console.log("error", e);
      //     userStore.setToken(undefined);
      //     location.reload();
      //   }
      //   break;
      // }
      default:
        if (msg) {
          timeoutMsg = msg;
        }
    }

    // errorMessageMode=‘modal’的时候会显示modal错误弹窗，而不是消息提示，用于一些比较重要的错误
    // errorMessageMode='none' 一般是调用时明确表示不希望自动弹出错误提示
    // if (url.includes('/czInsuranceAdvancePay')) {
    //   setTimeout(() => {
    //     messageStore.SetMsgInfo({
    //       type: 'error',
    //       msg: msg || 'error',
    //     });
    //   }, 10);
    // } else
    if (!noTipsURL.some(item => url?.includes(item))) {
      const __beginTime = new Date().getTime();
      timeoutMsg = msg || "error";
      // if (code === ResultEnum.cardCodeEdit) {
      //   // 会员编辑卡号占用时不提示报错
      //   timeoutMsg = "";
      // }
      (__beginTime - __sameDialog > DEBOUNCE || __lastErrMsg !== msg) &&
        !!timeoutMsg &&
        createNotification({
          type: "error",
          message: timeoutMsg
        });
      __sameDialog = __beginTime;
      __lastErrMsg = msg;
    } else {
      timeoutMsg &&
        createNotification({
          type: "error",
          message: timeoutMsg || "请求出错，请稍候重试"
        });
    }
    throw result;
  },

  // 请求之前处理config
  beforeRequestHook: (config, options) => {
    const { apiUrl, joinPrefix, joinParamsToUrl, formatDate, joinTime = true, urlPrefix } = options;

    if (joinPrefix) {
      config.url = `${urlPrefix}${config.url}`;
    }

    if (apiUrl && isString(apiUrl)) {
      config.url = `${apiUrl}${config.url}`;
    }
    const params = config.params || {};
    if (!params.token) params.token = getToken();
    const data = config.data || false;
    dataEmptyToNull(data);
    formatDate && data && !isString(data) && formatRequestDate(data);
    if (config.method?.toUpperCase() === RequestEnum.GET) {
      if (!isString(params)) {
        // 给 get 请求加上时间戳参数，避免从缓存中拿数据。
        config.params = Object.assign(params || {}, joinTimestamp(joinTime, false));
      } else {
        // 兼容restful风格
        config.url = config.url + params + `${joinTimestamp(joinTime, true)}`;
        config.params = undefined;
      }
    } else {
      if (!isString(params)) {
        formatDate && formatRequestDate(params);
        if (Reflect.has(config, "data") && config.data && Object.keys(config.data).length > 0) {
          config.data = data;
          config.params = params;
        } else {
          // 非GET请求如果没有提供data，则将params视为data
          config.data = params;
          config.params = undefined;
        }
        if (joinParamsToUrl) {
          config.url = setObjToUrlParams(
            config.url as string,
            Object.assign({}, config.params, config.data)
          );
        }
      } else {
        // 兼容restful风格
        config.url = config.url + params;
        config.params = undefined;
      }
    }
    return config;
  },

  /**
   * @description: 请求拦截器处理
   */
  requestInterceptors: (config, options) => {
    // 请求之前处理config
    const token = getToken();
    if (token && (config as Recordable)?.requestOptions?.withToken !== false) {
      // jwt token
      (config as Recordable).headers.Authorization = options.authenticationScheme
        ? `${options.authenticationScheme} ${token}`
        : token;
    }
    return config;
  },

  /**
   * @description: 响应拦截器处理
   */
  responseInterceptors: (res: AxiosResponse<any>) => {
    return res;
  },

  /**
   * @description: 响应错误处理
   */
  responseInterceptorsCatch: (error: any) => {
    const errorLogStore = useErrorLogStoreWithOut();
    errorLogStore.addAjaxErrorInfo(error);
    const { response, code, message, config } = error || {};
    const errorMessageMode = config?.requestOptions?.errorMessageMode || "none";
    const msg: string = response?.data?.error?.message ?? "";
    const err: string = error?.toString?.() ?? "";
    let errMessage = "";

    try {
      if (code === "ECONNABORTED" && message.indexOf("timeout") !== -1) {
        errMessage = "接口请求超时,请刷新页面重试!";
      }
      if (err?.includes("Network Error")) {
        errMessage = "网络异常，请检查您的网络连接是否正常!";
      }

      if (errMessage) {
        if (errorMessageMode === "modal") {
          createErrorModal({ title: "错误提示", message: errMessage });
        } else if (errorMessageMode === "message") {
          createNotification({ type: "error", message: errMessage });
        }
        return Promise.reject(error);
      }
    } catch (error) {
      throw new Error(error as unknown as string);
    }
    checkStatus(error?.response?.status, msg, errorMessageMode);
    return Promise.reject(error);
  }
};

function createAxios(opt?: Partial<CreateAxiosOptions>) {
  return new VAxios(
    deepMerge(
      {
        // See https://developer.mozilla.org/en-US/docs/Web/HTTP/Authentication#authentication_schemes
        // authentication schemes，e.g: Bearer
        authenticationScheme: "Bearer",
        timeout: 60 * 1000,
        // 基础接口地址
        baseURL: globSetting.baseUrl,

        headers: {
          "Content-Type": ContentTypeEnum.JSON,
          reqsrc: SrcTypeEnum.POS
        },
        // 如果是form-data格式
        // headers: { 'Content-Type': ContentTypeEnum.FORM_URLENCODED },
        // 数据处理方式
        transform,
        // 配置项，下面的选项都可以在独立的接口请求中覆盖
        requestOptions: {
          // 默认将prefix 添加到url
          joinPrefix: true,
          // 是否返回原生响应头 比如：需要获取响应头时使用该属性
          isReturnNativeResponse: false,
          // 需要对返回数据进行处理
          isTransformResponse: true,
          // post请求的时候添加参数到url
          joinParamsToUrl: false,
          // 格式化提交参数时间
          formatDate: true,
          // 消息提示类型
          errorMessageMode: "message",
          // 接口地址
          apiUrl: globSetting.apiUrl,
          // 接口拼接地址
          urlPrefix: urlPrefix,
          //  是否加入时间戳
          joinTime: true,
          // 忽略重复请求
          ignoreCancelToken: true,
          // 是否携带token
          withToken: true
        }
      },
      opt || {}
    )
  );
}
export const defHttp = createAxios();

// other api url
// export const otherHttp = createAxios({
//   requestOptions: {
//     apiUrl: 'xxx',
//     urlPrefix: 'xxx',
//   },
// });
