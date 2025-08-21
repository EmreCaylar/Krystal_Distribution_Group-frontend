import type { PurchaseOrder } from "./PurchaseOrder";

export interface ShippingOrder {
    shippingOrderId: string;
    vessel: string;
    status: string;

    inspectionOperation: boolean;
    bunkeringOperation: boolean;

    expectedTimeOfArrival: string;
    actualTimeOfArrival: string | null;
    expectedTimeOfDeparture: string;
    actualTimeOfDeparture: string | null;

    inspectorSignature: string | null;
    signatureDateTime: string | null;
}
