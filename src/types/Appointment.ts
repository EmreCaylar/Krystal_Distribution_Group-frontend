import type {Truck} from "./Truck.ts";
import type {PayloadDeliveryTicket} from "./payloadDeliveryTicket.ts";

export interface DeliveryAppointment {
    appointmentId: string;
    truck: Truck;
    appointmentStatus: string;
    amountToBeDelivered: number;
    materialToBeDelivered: string;
    appointmentTime: string;
    actualArrivalTime?: string;
    departureTime?: string;
    completed: boolean;
    confirmed: boolean;
    onSite: boolean;
    payloadDeliveryTicket?: PayloadDeliveryTicket;
}