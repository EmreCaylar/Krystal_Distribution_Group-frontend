import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createAppointment as createAppointmentAPI } from '../services/appointmentService.ts';
import type { AppointmentCreation } from '../types/AppointmentCreation.ts';

export function useCreateAppointment() {
    const queryClient = useQueryClient();

    // useMutation returns an object with `mutate` function
    return useMutation({
        mutationFn: (appointment: AppointmentCreation) => createAppointmentAPI(appointment),
        onSuccess: () => {
            queryClient.invalidateQueries(['appointments']); // refresh
        },
    });

}
