import { defHttp } from "@/utils/http";
import { baseUrlApi } from "../utils";

/** 品类年销售 */
export const getCategorySaleYtd = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/category_sale_ytd"),
    data
  });
};

// 线上驾驶舱-------------日销售趋势-------------------

/** 线上驾驶舱首页-日销售趋势-日 */
export const getOnlineSaleTrendDay = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/online_sale_trend_day"),
    data
  });
};

/** 线上驾驶舱首页-日销售趋势-周 */
export const getOnlineSaleTrendWeek = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/online_sale_trend_week"),
    data
  });
};

/** 线上驾驶舱首页-日销售趋势-月 */
export const getOnlineSaleTrendMonth = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/online_sale_trend_month"),
    data
  });
};

/** 线上驾驶舱首页-日销售趋势-自定义 */
export const getOnlineSaleTrendCustom = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/online_sale_trend_custom"),
    data
  });
};

// 线上驾驶舱-------------线上销售额-------------------

/** 线上驾驶舱首页-线上销售额-日 */
export const getOnlineSaleAmtDay = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/online_sale_amt_cnt_day"),
    data
  });
};

/** 线上驾驶舱首页-线上销售额-周 */
export const getOnlineSaleAmtWeek = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/online_sale_amt_cnt_week"),
    data
  });
};

/** 线上驾驶舱首页-线上销售额-月 */
export const getOnlineSaleAmtMonth = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/online_sale_amt_cnt_month"),
    data
  });
};

/** 线上驾驶舱首页-线上销售额-自定义 */
export const getOnlineSaleAmtCustom = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/online_sale_amt_cnt_custom"),
    data
  });
};

// 线上驾驶舱-------------线上利润-------------------

/** 线上驾驶舱首页-线上利润-日 */
export const getOnlineSaleProfitDay = <T>(data?: object) => {
  return defHttp.get<T>({
    url: baseUrlApi("/online_sale_profit_day"),
    data
  });
};

/** 线上驾驶舱首页-线上利润-周 */
export const getOnlineSaleProfitWeek = <T>(data?: object) => {
  return defHttp.get<T>({
    url: baseUrlApi("/online_sale_profit_week"),
    data
  });
};

/** 线上驾驶舱首页-线上利润-月 */
export const getOnlineSaleProfitMonth = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/online_sale_profit_month"),
    data
  });
};

/** 线上驾驶舱首页-线上利润-自定义 */
export const getOnlineSaleProfitCustom = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/online_sale_profit_custom"),
    data
  });
};

/** 线上驾驶舱首页-时间范围的时间戳范围 */
export const getOnlineSaleTimeRange = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/online_sale_time_range"),
    data
  });
};

/** 线上驾驶舱首页-数据明细表-日 */
export const getOnlineSaleDetailTableDay = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/online_sale_detail_table_amt_cnt_day"),
    data
  });
};

/** 线上驾驶舱首页-数据明细表-周 */
export const getOnlineSaleDetailTableWeek = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/online_sale_detail_table_amt_cnt_week"),
    data
  });
};
/** 线上驾驶舱首页-数据明细表-月 */
export const getOnlineSaleDetailTableMonth = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/online_sale_detail_table_amt_cnt_month"),
    data
  });
};
/** 线上驾驶舱首页-数据明细表-自定义 */
export const getOnlineSaleDetailTableCustom = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/online_sale_detail_table_amt_cnt_custom"),
    data
  });
};

/** 线上驾驶舱首页-系列销售及内占比-日 */
export const getOnlineSaleSeriesAmtDay = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/online_sale_model_amt_cnt_day"),
    data
  });
};

/** 线上驾驶舱首页-系列销售及内占比-周 */
export const getOnlineSaleSeriesAmtWeek = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/online_sale_model_amt_cnt_week"),
    data
  });
};

/** 线上驾驶舱首页-系列销售及内占比-月 */
export const getOnlineSaleSeriesAmtMonth = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/online_sale_model_amt_cnt_month"),
    data
  });
};

/** 线上驾驶舱首页-系列销售及内占比-自定义 */
export const getOnlineSaleSeriesAmtCustom = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/online_sale_model_amt_cnt_custom"),
    data
  });
};

/** 线上驾驶舱首页-产品-线上驾驶舱首页_维度_上市时间 */
export const getOnlineSaleDimLaunchTime = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/online_sale_dim_launch_time"),
    data
  });
};

/** 线上驾驶舱首页-产品-线上驾驶舱首页_维度_产品型号  */
export const getOnlineSaleDimProductModel = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/online_sale_dim_product_model"),
    data
  });
};

/** 线上驾驶舱首页-销售趋势-日 */
export const getOnlineSaleSeriesAmtTrendDay = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/online_sale_model_amt_trend_comp_day"),
    data
  });
};

/** 线上驾驶舱首页-销售趋势-周 */
export const getOnlineSaleSeriesAmtTrendWeek = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/online_sale_model_amt_trend_comp_week"),
    data
  });
};

/** 线上驾驶舱首页-销售趋势-月 */
export const getOnlineSaleSeriesAmtTrendMonth = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/online_sale_model_amt_trend_comp_month"),
    data
  });
};

/** 线上驾驶舱首页-销售趋势-自定义 */
export const getOnlineSaleSeriesAmtTrendCustom = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/online_sale_model_amt_trend_comp_custom"),
    data
  });
};
/** 线上驾驶舱首页-市场分析-总大盘趋势 */
export const getOnlineSaleSeriesAmtTrendTotal = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/amt_trend"),
    data
  });
};
/** 线上驾驶舱首页-市场分析-市场占有率 */
export const getOnlineSaleSeriesAmtTrendShare = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/market_theme_analysis_share"),
    data
  });
};
/** 线上驾驶舱首页-市场分析-价格段市场占有率分析 */
export const getAdsMarketThemeAnalysisPriceTagShare = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/online_sale_price_band_market_share"),
    data
  });
};

// 线上驾驶舱-------------销售明细报表-------------------
/** 线上驾驶舱首页-销售-数据明细表-系列-日 */
export const getOnlineSaleDetailTableSeriesDay = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/online_sale_detail_table_series_day"),
    data
  });
};

/** 线上驾驶舱首页-销售-数据明细表-系列-周 */
export const getOnlineSaleDetailTableSeriesWeek = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/online_sale_detail_table_series_week"),
    data
  });
};

/** 线上驾驶舱首页-销售-数据明细表-系列-周 */
export const getOnlineSaleDetailTableSeriesCustom = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/online_sale_detail_table_series_custom"),
    data
  });
};

/** 线上驾驶舱首页-销售-数据明细表-系列-周 */
export const getOnlineSaleDetailTableSeriesMonth = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/online_sale_detail_table_series_month"),
    data
  });
};

/** 线上驾驶舱首页-销售-数据明细表-新-系列-日 */
export const getOnlineSaleDetailTableModelDay = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/online_sale_detail_table_model_day"),
    data
  });
};

/** 线上驾驶舱首页-销售-数据明细表-新-系列-周 */
export const getOnlineSaleDetailTableModelWeek = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/online_sale_detail_table_model_week"),
    data
  });
};

/** 线上驾驶舱首页-销售-数据明细表-新-系列-周 */
export const getOnlineSaleDetailTableModelCustom = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/online_sale_detail_table_model_custom"),
    data
  });
};

/** 线上驾驶舱首页-销售-数据明细表-新-系列-周 */
export const getOnlineSaleDetailTableModelMonth = <T>(data?: object) => {
  return defHttp.post<T>({
    url: baseUrlApi("/online_sale_detail_table_model_month"),
    data
  });
};
