export enum Material {
    CEMENT = "CEMENT",
    GYPSIUM = "GYPSIUM",
    PETCOKE = "Petcoke",
    IRONORE = "Ironore",
    SLAG = "Slag"
}
export interface AppointmentCreation {
    sellerId: string;
    appointmentDateTime: string;
    licensePlate: string;
    material: Material; // dropdown options
    amount: number;
    truckWeightNet: number;
    truckWeightGross: number;
}
