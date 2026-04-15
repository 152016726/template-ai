import { defineStore } from "pinia";
import { type saleType, store } from "../utils";
import { DictOfflineType } from "@/utils/staticData";

export const useSaleStore = defineStore("pure-sale", {
  state: (): saleType => ({
    dimension: DictOfflineType.CHANNEL
  }),
  getters: {
    getDimension(state) {
      return state.dimension;
    }
  },
  actions: {
    CHANGE_SETTING({ key, value }) {
      if (Reflect.has(this, key)) {
        this[key] = value;
      }
    }
  }
});

export function useSaleStoreHook() {
  return useSaleStore(store);
}
