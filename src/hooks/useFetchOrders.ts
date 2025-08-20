// src/hooks/useFetchPurchaseOrders.ts
import { useQuery } from "@tanstack/react-query";
import type {PurchaseOrder} from "../types/PurchaseOrder.ts";
import {getPurchaseOrders} from "../services/ordersService.ts";


export const useFetchPurchaseOrders = (date: string, pollingInterval = 10000) => {
    return useQuery<PurchaseOrder[], Error>({
        queryKey: ["purchaseOrders", date],
        queryFn: () => getPurchaseOrders(date),
        staleTime: 1000 * 60 * 5,
        retry: 1,
        refetchInterval: pollingInterval,
        refetchIntervalInBackground: true,
    });
};
