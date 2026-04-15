export const BASE_FONTSIZE = 16; // 基准FontSize是100

export const MIN_FONTSIZE = 12; // 最小FontSize是100

export const MAX_SCREENSIZE = 1620; // 最小FontSize是100

export const ERROR_TIPS = {
  operationFailed: "操作失败",
  errorTip: "错误提示",
  errorMessage: "操作失败,系统异常!",
  timeoutMessage: "登录超时,请重新登录!",
  apiTimeoutMessage: "接口请求超时,请刷新页面重试!",
  apiRequestFailed: "请求出错，请稍候重试",
  networkException: "网络异常",
  networkExceptionMsg: "网络异常，请检查您的网络连接是否正常!",

  errMsg401: "用户没有权限（令牌、用户名、密码错误）!",
  errMsg403: "用户得到授权，但是访问是被禁止的。!",
  errMsg404: "网络请求错误,未找到该资源!",
  errMsg405: "网络请求错误,请求方法未允许!",
  errMsg408: "网络请求超时!",
  errMsg500: "服务器错误,请联系管理员!",
  errMsg501: "网络未实现!",
  errMsg502: "网络错误!",
  errMsg503: "服务不可用，服务器暂时过载或维护!",
  errMsg504: "网络超时!",
  errMsg505: "http版本不支持该请求!"
};

export const TOP_NAV = 48; // 在1440屏幕下顶部栏的高度是48px
export const TOP_TAB = 34; // 在1440屏幕下tab栏的高度是34px
export const LINE_GAP = 16; // Form与table区域的间隔区域高度
export const PADDING = 48; // 内容区域上下padding和
export const MARGIN = 24; // 内容区域上下margin和
export const BOTTOM = 50; // 底部版权栏目是50px高度
export const PAGINATIONFOOT = 64; // 分页的高度

// 销售日期类型
export const SALE_DATE_TYPE = [
  {
    label: "月",
    value: "month"
  },
  {
    label: "周",
    value: "week"
  },
  {
    label: "日",
    value: "day"
  },
  {
    label: "自定义",
    value: "custom"
  }
];

export enum DateTypeCode {
  MONTH = "month",
  WEEK = "week",
  DAY = "day",
  CUSTOM = "custom"
}

export enum DictCode {
  CHANNEL = "channel",
  CATEGORY = "category",
  SHOP_NAME = "shop_name"
}

export enum DictOnlineCode {
  CHANNEL = "channel",
  CATEGORY = "category",
  SHOP_NAME = "shop_name",
  PRICE_BRAND = "price_band",
  PRICE_PERIOD = "price_period",
  TRADING_ATTRIBUTES = "trading_attributes",
  OPERATING_UNIT = "operating_unit",
  MACHINE_TYPE = "machine_type",
  AREA_ANALYSIS = "area_analysis"
}

export enum DictOfflineType {
  CHANNEL = "channel",
  CATEGORY = "category"
}

export enum DictSaleCode {
  CHANNEL = "channel_level1",
  CATEGORY = "category"
}

export const CATEGORY_LIST = [
  {
    label: "燃热",
    value: "燃热"
  },
  {
    label: "电热",
    value: "电热"
  },
  {
    label: "燃气灶",
    value: "燃气灶"
  },
  {
    label: "油烟机",
    value: "油烟机"
  },
  {
    label: "消毒柜",
    value: "消毒柜"
  }
];

export const B_TYPE_LIST = [
  {
    label: "销额",
    value: "销额"
  },
  {
    label: "市占率",
    value: "市场占有率 "
  }
];
