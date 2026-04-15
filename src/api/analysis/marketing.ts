import { defHttp } from "@/utils/http";
import { baseUrlApi } from "../utils";

/** 经营驾驶舱首页-市场tab-品牌市占 */
export const getOperationsMarketShare = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/operations_market_share"),
    data
  });
};

/** 经营驾驶舱首页-市场tab-品牌市占-月趋势 */
export const getOperationsMarketShareTrend = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/operations_market_share_trend"),
    data
  });
};

/** 经营驾驶舱首页-市场tab-品牌市占-表格 */
export const getOperationsMarketShareTable = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/operations_market_share_table"),
    data
  });
};
