import { useQuery } from "@tanstack/react-query";
import { getWarehouses } from "../services/warehouseService";
import type { Warehouse } from "../types/warehouse";

export const useFetchWarehouses = () => {
    return useQuery<Warehouse[], Error>({
        queryKey: ["warehouses"],
        queryFn: getWarehouses,
    });
};
