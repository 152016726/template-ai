import { defHttp } from "@/utils/http";
import { baseUrlApi } from "./utils";

type KeyDict = {
  type: string;
};

export type KeyDictRes = {
  type: string;
  dict_key: string;
  dict_value: string;
};

/** 字典 */
export const getKeyDict = (data?: KeyDict): Promise<KeyDictRes[]> => {
  return defHttp.post<KeyDictRes[]>({
    url: baseUrlApi("/key_dict"),
    data
  });
};
