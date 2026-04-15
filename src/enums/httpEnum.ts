/**
 * @description: Request result set
 */
export enum ResultEnum {
  TIMEOUT = 401,
  TYPE = "success",
  success = 0, // 成功
  error = 500 // 异常
}

/**
 * @description: request method
 */
export enum RequestEnum {
  GET = "GET",
  POST = "POST",
  PUT = "PUT",
  DELETE = "DELETE"
}

/**
 * @description:  contentType
 */
export enum ContentTypeEnum {
  // json
  JSON = "application/json;charset=UTF-8",
  // form-data qs
  FORM_URLENCODED = "application/x-www-form-urlencoded;charset=UTF-8",
  // form-data  upload
  FORM_DATA = "multipart/form-data;charset=UTF-8"
}

export enum SrcTypeEnum {
  YOS = "yos",
  POS = "pos"
}
