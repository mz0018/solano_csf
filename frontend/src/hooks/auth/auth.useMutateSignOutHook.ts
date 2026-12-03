import { signOutService } from '../../services/auth/auth.service';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { CSFCustomToaster } from '../../components/CSFCustomToaster';

export const useMutateSignOutHook = () => {

    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: signOutService,

        onSuccess: (data) => {
            queryClient.clear();
            
            CSFCustomToaster.success(data);

            window.location.replace('/signin');
        },

        onError: (error: Error) => {
            CSFCustomToaster.error(error.message);
        }
    });
}