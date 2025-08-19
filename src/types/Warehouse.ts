import type {Seller} from "./Seller.ts";
import type {RawMaterial} from "./RawMaterial.ts";

export interface Warehouse {
    warehouseId: string;
    capacityInKT: number;
    rawMaterial: RawMaterial;
    seller: Seller;
}