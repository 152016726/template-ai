// 设置系统设置Store
export interface SystemState {
  rootSize: number;
  radio: number;
  globalLoading: boolean; // 全局的请求loading状态
  isShowBottom: boolean; // 是否显示底部的公司信息
  supplierList: []; // 供应商列表
  warehouseList: []; // 仓库列表
  materialTypeList: []; // 物料类型列表
}

// Error-log information
export interface ErrorLogInfo {
  // Type of error
  type: ErrorTypeEnum;
  // Error file
  file: string;
  // Error name
  name?: string;
  // Error message
  message: string;
  // Error stack
  stack?: string;
  // Error detail
  detail: string;
  // Error url
  url: string;
  // Error time
  time?: string;
}
