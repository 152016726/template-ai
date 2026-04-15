import { defHttp } from "@/utils/http";
import { baseUrlApi } from "../utils";

/** 指标卡参数 */
export interface LifeCycMgmCardResult {
  code: number;
  message?: string;
  data: Array<{
    report_month: "2026-01-28T01:51:14.726Z";
    report_month_str: "string";
    product_cycle: "string";
    tot_cnt: 0;
    cnt_cjhp: 0;
    cnt_qtzlpx: 0;
    tot_cnt_lm: 0;
    tot_cnt_ly: 0;
    tot_cnt_mom: 0;
    tot_cnt_yoy: 0;
    dw_update_time: "string";
  }>;
}

/** 渠道筛选参数 */
export interface LifeCycMgmChnFilterResult {
  code: number;
  message?: string;
  data: Array<{
    channelLvl1: string;
    channelSub: string;
  }>;
}

/** 品类筛选参数 */
export interface LifeCycMgmCateFilterResult {
  code: number;
  message?: string;
  data: Array<{
    category: string;
  }>;
}

/** 明细参数 */
export interface LifeCycMgmDtlParams {
  channel_lvl1: string;
  category: string;
  product_cycle: string;
}

/** 明细 */
export interface LifeCycMgmDtlResult {
  code: number;
  message?: string;
  data: Array<{
    report_month: string;
    report_month_str: string;
    channel_lvl1: string;
    channel_sub: string;
    category: string;
    series: string;
    product_cycle: string;
    sale_amt: number;
    profit_rate: number;
    sale_amt_ly: number;
    price_segment: string;
    tot_sale_amt: number;
    sale_amt_yoy: number;
    sale_amt_propertion: number;
    dw_update_time: string;
  }>;
}

/** 指标卡 */
export const getLifeCycMgmCard = (data?: object) => {
  return defHttp.post<LifeCycMgmCardResult>({
    url: baseUrlApi("/life_cyc_mgm_card"),
    data
  });
};

/** 渠道筛选 */
export const getLifeCycMgmChnFilter = (data?: object) => {
  return defHttp.post<LifeCycMgmChnFilterResult>({
    url: baseUrlApi("/life_cyc_mgm_chn_filter"),
    data
  });
};

/** 品类筛选 */
export const getLifeCycMgmCateFilter = (data?: object) => {
  return defHttp.post<LifeCycMgmCateFilterResult>({
    url: baseUrlApi("/life_cyc_mgm_cate_filter"),
    data
  });
};

/** 明细 */
export const getLifeCycMgmDtl = (data?: LifeCycMgmDtlParams) => {
  return defHttp.post<LifeCycMgmDtlResult>({
    url: baseUrlApi("/life_cyc_mgm_dtl"),
    data
  });
};
