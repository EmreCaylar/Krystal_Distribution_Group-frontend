
import api from "./axios";
import type {Appointment} from "../types/Appointment.ts"; // your axios instance

export async function createAppointment(appointment: Appointment): Promise<Appointment> {
    const { data } = await api.post<Appointment>("/landside/appointment", appointment);
    return data;
}

export async function getAppointments(): Promise<Appointment[]> {
    const { data } = await api.get<Appointment[]>("/appointment");
    return data;
}
