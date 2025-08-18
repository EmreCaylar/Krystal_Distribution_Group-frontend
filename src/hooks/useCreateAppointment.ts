import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createAppointment as createAppointmentAPI } from '../services/appointmentService.ts';
import type { Appointment } from '../types/Appointment';

export function useCreateAppointment() {
    const queryClient = useQueryClient();

    // useMutation returns an object with `mutate` function
    return useMutation({
        mutationFn: (appointment: Appointment) => createAppointmentAPI(appointment),
        onSuccess: () => {
            queryClient.invalidateQueries(['appointments']); // refresh
        },
    });
}
