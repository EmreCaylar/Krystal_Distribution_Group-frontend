import type {Seller} from "./Seller.ts";
import type {RawMaterial} from "./RawMaterial.ts";
import type {WarehouseActivity} from "./WarehouseActivity.ts";

export interface Warehouse {
    warehouseId: string;
    capacityInKT: number;
    rawMaterial: RawMaterial;
    seller: Seller;
    currentCapacity: number;
    activity: WarehouseActivity[]
}