// useFetchAppointments.ts
import { useQuery } from "@tanstack/react-query";
import { getAppointments } from "../services/appointmentService";
import type { DeliveryAppointment } from "../types/Appointment";

export function useAppointments(date: string, pollingInterval = 10000) {
    return useQuery<DeliveryAppointment[]>({
        queryKey: ["appointments", date],
        queryFn: () => getAppointments(date),
        staleTime: 1000 * 60 * 5,
        retry: 1,
        refetchInterval: pollingInterval,
        refetchIntervalInBackground: true,
    });
}
