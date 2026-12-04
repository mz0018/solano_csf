import { useQuery } from '@tanstack/react-query';
import { verifyAuthSessionService } from '../../services/auth/auth.service';

export const useQueryVerifySessionHook = () => {
    return useQuery({
        queryKey: ['auth','session'],
        queryFn: verifyAuthSessionService,
        refetchOnWindowFocus: true,
        refetchIntervalInBackground: false,
        retry: false,
    });
}