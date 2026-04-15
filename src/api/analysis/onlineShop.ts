import { defHttp } from "@/utils/http";
import { baseUrlApi } from "../utils";

// 营销驾驶舱-------------营销销售额-------------------

/** 营销驾驶舱首页-营销销售额-日 */
export const getOperationsSaleAmtDay = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/operations_sale_amt_day"),
    data
  });
};

/** 营销驾驶舱首页-营销销售额-周 */
export const getOperationsSaleAmtWeek = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/operations_sale_amt_week"),
    data
  });
};

/** 营销驾驶舱首页-营销销售额-月 */
export const getOperationsSaleAmtMonth = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/operations_sale_amt_month"),
    data
  });
};

/** 营销驾驶舱首页-营销销售额-自定义 */
export const getOperationsSaleAmtCustom = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/operations_sale_amt_custom"),
    data
  });
};

// 营销驾驶舱-------------营销销售额-------------------

/** 营销驾驶舱首页-营销销售table-日 */
export const getOperationsDetailTableDay = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/operations_detail_table_day"),
    data
  });
};

/** 营销驾驶舱首页-营销销售table-周 */
export const getOperationsDetailTableWeek = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/operations_detail_table_week"),
    data
  });
};

/** 营销驾驶舱首页-营销销售table-月 */
export const getOperationsDetailTableMonth = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/operations_detail_table_month"),
    data
  });
};

/** 营销驾驶舱首页-营销销售table-自定义 */
export const getOperationsDetailTableCustom = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/operations_detail_table_custom"),
    data
  });
};

// 营销驾驶舱-------------指标卡-------------------

/** 营销驾驶舱首页-营销销售table-日 */
export const getOperationsIndicatDay = <T>(data?: object) => {
  return defHttp.get<T>({
    url: baseUrlApi("/operations_indicat_day"),
    data
  });
};

/** 营销驾驶舱首页-营销销售table-周 */
export const getOperationsIndicatWeek = <T>(data?: object) => {
  return defHttp.get<T>({
    url: baseUrlApi("/operations_indicat_week"),
    data
  });
};

/** 营销驾驶舱首页-营销销售table-月 */
export const getOperationsIndicatMonth = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/operations_indicat_month"),
    data
  });
};

/** 营销驾驶舱首页-营销销售table-自定义 */
export const getOperationsIndicatCustom = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/operations_indicat_custom"),
    data
  });
};

// 营销驾驶舱-------------table详情-------------------

/** 营销驾驶舱首页-营销销售table-日 */
export const getOperationsDetailTableSeriesDay = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/operations_detail_table_series_day"),
    data
  });
};

/** 营销驾驶舱首页-营销销售table-周 */
export const getOperationsDetailTableSeriesWeek = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/operations_detail_table_series_week"),
    data
  });
};

/** 营销驾驶舱首页-营销销售table-月 */
export const getOperationsDetailTableSeriesMonth = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/operations_detail_table_series_month"),
    data
  });
};

/** 营销驾驶舱首页-营销销售table-自定义 */
export const getOperationsDetailTableSeriesCustom = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/operations_detail_table_series_custom"),
    data
  });
};

// 营销驾驶舱-------------营业情况数据-------------------

/** 营销驾驶舱首页-营销销售table-日 */
export const getOperationsMomAmtDay = <T>() => {
  return defHttp.get<T>({
    url: baseUrlApi("/operations_mom_amt_day")
  });
};

/** 营销驾驶舱首页-营销销售table-周 */
export const getOperationsMomAmtWeek = <T>() => {
  return defHttp.get<T>({
    url: baseUrlApi("/operations_mom_amt_week")
  });
};

/** 营销驾驶舱首页-营销销售table-月 */
export const getOperationsMomAmtMonth = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/operations_mom_amt_month"),
    data
  });
};

/** 营销驾驶舱首页-营销销售table-自定义 */
export const getOperationsMomAmtCustom = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/operations_mom_amt_custom"),
    data
  });
};
