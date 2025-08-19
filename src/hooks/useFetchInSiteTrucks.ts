import { useQuery } from '@tanstack/react-query';
import { getOnSite } from '../services/appointmentService.ts';

export function useFetchInSiteTrucks(date: string) {
    const { data = 0, isLoading, isError } = useQuery({
        queryKey: ["trucks-on-site", date],
        queryFn: () => getOnSite(date),
    });

    return { data, isLoading, isError };
}

