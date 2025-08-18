import type {Truck} from "./Truck.ts";

export interface DeliveryAppointment {
    appointmentId: string;
    truck: Truck;
    amountToBeDelivered: number;
    materialToBeDelivered: string;
    appointmentTime: string;
    actualArrivalTime?: string;
    departureTime?: string;
    completed: boolean;
    isOnSite: boolean;
}