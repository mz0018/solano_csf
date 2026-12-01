import { useQuery } from '@tanstack/react-query';
import { searchClientService } from '../../services/SuperAdminService';

export const useQueryGetClientsBySearchHook = (searchTerm: string) => {
    return useQuery({
        queryKey: ["clients", "search", searchTerm],
        queryFn: () => searchClientService(searchTerm),
        enabled: true,
        staleTime: 30 * 1000,
    });
}