import { useQuery } from '@tanstack/react-query';
import { searchSuperAdminClientService } from '../../services/SuperAdminService';

export const useQueryGetClientsBySearchHook = (searchTerm: string) => {
    return useQuery({
        queryKey: ["clients", "search", searchTerm],
        queryFn: () => searchSuperAdminClientService(searchTerm),
        enabled: true,
        staleTime: 30 * 1000,
    });
}