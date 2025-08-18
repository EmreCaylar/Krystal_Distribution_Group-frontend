import type {Truck} from "./Truck.ts";

export enum Material {
    CEMENT = "CEMENT",
    GYPSIUM = "GYPSIUM",
    PETCOKE = "Petcoke",
    IRONORE = "Iron ore",
    SLAG = "Slag"
}
export interface AppointmentCreation {
    sellerId: string;
    appointmentDateTime: string;
    truck: Truck;
    material: Material; // dropdown options
    amount: number;
    truckWeightNet: number;
    truckWeightGross: number;
}
