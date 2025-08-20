import { useQuery } from '@tanstack/react-query';
import { getOnSite } from '../services/appointmentService.ts';

export function useFetchInSiteTrucks(date: string, pollingInterval = 1000) {
    const { data = 0, isLoading, isError } = useQuery({
        queryKey: ["trucks-on-site", date],
        queryFn: () => getOnSite(date),
        refetchInterval: pollingInterval,
        refetchIntervalInBackground: true,
    });

    return { data, isLoading, isError };
}

