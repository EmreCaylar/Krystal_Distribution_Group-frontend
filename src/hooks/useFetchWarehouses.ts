import { useQuery } from "@tanstack/react-query";
import { getWarehouses } from "../services/warehouseService";
import type {Warehouse} from "../types/Warehouse.ts";

export const useFetchWarehouses = (pollingInterval = 10000) => {
    return useQuery<Warehouse[], Error>({
        queryKey: ["warehouses"],
        queryFn: getWarehouses,
        refetchInterval: pollingInterval,
        refetchIntervalInBackground: true,
    });
};
