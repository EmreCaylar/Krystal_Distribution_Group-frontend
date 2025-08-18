
import api from "./axios";
import type {AppointmentCreation} from "../types/AppointmentCreation.ts";
import type {DeliveryAppointment} from "../types/Appointment.ts"; // your axios instance

export async function createAppointment(appointment: AppointmentCreation): Promise<AppointmentCreation> {
    const { data } = await api.post<AppointmentCreation>("/landside/appointment", appointment);
    return data;
}

export async function getAppointments(date: string): Promise<DeliveryAppointment[]> {
    const { data } = await api.get<DeliveryAppointment[]>("/landside/appointments", {
        params: { date },
    });
    return data;
}
