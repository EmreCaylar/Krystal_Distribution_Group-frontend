import type {Seller} from "./Seller.ts";
import type {ShippingOrder} from "./ShippingOrder.ts";

interface MaterialLines {
    material: string;
    amountInTons: number;
    pricePerTonn: number;
}

export interface PurchaseOrder {
    poId: string;
    buyer: string;
    materialLines: MaterialLines[];
    date: Date;
    seller: Seller

    shippingOrder?: ShippingOrder | null;
}
