import type {ShippingOrder} from "./ShippingOrder.ts";

interface MaterialLines {
    material: string;
    amountInTons: number;
    pricePerTonn: number;
}

export interface PurchaseOrder {
    id: string;
    buyerId: string;
    materials: MaterialLines[];
    pickUpDateTime: Date;
    sellerId: string

    shippingOrderDto?: ShippingOrder | null;
}
