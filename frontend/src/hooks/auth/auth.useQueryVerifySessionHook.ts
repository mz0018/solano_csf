import { useQuery } from '@tanstack/react-query';
import { verifyAuthSessionService } from '../../services/auth/auth.service';

export const useQueryVerifySessionHook = () => {
    return useQuery({
        queryKey: ['auth','session'],
        queryFn: verifyAuthSessionService,
        refetchInterval: (query) => query.state.data ? 30_000 : false,
        refetchOnWindowFocus: true,
        refetchIntervalInBackground: false,
        retry: false,
    });
}