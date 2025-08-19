
import api from "./axios";
import type {AppointmentCreation} from "../types/AppointmentCreation.ts";
import type {DeliveryAppointment} from "../types/Appointment.ts"; // your axios instance

export async function createAppointment(appointment: AppointmentCreation): Promise<AppointmentCreation> {
    console.log("Payload:", appointment);
    const { data } = await api.post<AppointmentCreation>("/landside/appointment", appointment);
    return data;
}

export async function getAppointments(date: string): Promise<DeliveryAppointment[]> {
    const { data } = await api.get<DeliveryAppointment[]>("/landside/appointments", {
        params: { date },
    });
    return data;
}
export async function getOnSite(date: string): Promise<number> {
    const { data } = await api.get<number>("/landside/trucks-on-site", {
        params: { date },
    });
    return data;
}

