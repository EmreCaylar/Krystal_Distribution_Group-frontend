
import api from "./axios";
import type {Warehouse} from "../types/Warehouse.ts";

export const getWarehouses = async (): Promise<Warehouse[]> => {
    const {data} = await api.get<Warehouse[]>(`/warehousing/warehouses`);
    return data;
};
