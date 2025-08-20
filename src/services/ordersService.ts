
import api from "./axios";
import type {PurchaseOrder} from "../types/PurchaseOrder.ts";

export async function getPurchaseOrders(date: string): Promise<PurchaseOrder[]> {
    const {data} = await api.get<PurchaseOrder[]>(`/waterside/purchaseOrders`, {
        params: { date },
    });
    return data;
};
